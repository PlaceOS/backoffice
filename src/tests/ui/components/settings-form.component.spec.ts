import { provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
    updateSettings: vi.fn(),
    addSettings: vi.fn(),
    notifyError: vi.fn(),
    user: { sys_admin: true, support: true },
}));

vi.mock('../../../app/common/notifications', () => ({
    notifyError: mocks.notifyError,
    notifySuccess: vi.fn(),
}));

vi.mock('@placeos/ts-client', async (importOriginal) => {
    const actual = await importOriginal<typeof import('@placeos/ts-client')>();
    return {
        ...actual,
        settings: {
            ...actual.settings,
            update: vi.fn(
                fromV1Mock(mocks.updateSettings, ['id', 'body', '...']),
            ),
            create: vi.fn(fromV1Mock(mocks.addSettings, ['body', '...'])),
        },
    };
});

vi.mock('../../../app/users/users.service', () => ({
    BackofficeUsersService: class {
        public currentSignal() {
            return signal(mocks.user);
        }
    },
}));

import { Settings } from '@placeos/ts-client';
import { ItemDrafts } from '../../../app/common/item-drafts';
import { ActiveItemService } from '../../../app/common/item.service';
import { newItem } from '../../../app/common/placeos';
import { SettingsFormComponent } from '../../../app/ui/forms/settings-form.component';
import { BackofficeUsersService } from '../../../app/users/users.service';
const { fromV1Mock } = await vi.hoisted(
    () => import('@placeos/ts-client/compat'),
);

const MASK = '<COMMON.SETTINGS_MASKED>';

function createForm() {
    const component = TestBed.runInInjectionContext(
        () => new SettingsFormComponent(),
    );
    component.settings.set(
        [0, 1, 2, 3].map((level) =>
            newItem(Settings, {
                id: `settings-${level}`,
                encryption_level: level,
                settings_string: `level${level}: value`,
                keys: [`level${level}`],
            }),
        ) as never,
    );
    TestBed.tick();
    return component;
}

describe('SettingsFormComponent', () => {
    beforeEach(() => {
        mocks.user = { sys_admin: true, support: true };
        mocks.updateSettings.mockReset();
        mocks.notifyError.mockReset();
        mocks.updateSettings.mockImplementation((id, details) =>
            Promise.resolve(details),
        );
        TestBed.configureTestingModule({
            providers: [
                provideZonelessChangeDetection(),
                BackofficeUsersService,
            ],
        });
    });

    it('validates the new draft when the editor stays open', () => {
        const component = createForm();
        component.updateSetting(0, 'first: [');
        expect(component.has_errors()).toBe(true);

        TestBed.inject(ItemDrafts).select('systems', 'sys-2');
        component.updateSetting(0, 'second: value');
        expect(component.has_errors()).toBe(false);
        component.updateSetting(0, 'second: [');
        expect(component.has_errors()).toBe(true);
    });

    it('saves only the changed levels', () => {
        const component = createForm();
        component.updateSetting(0, 'level0: changed');
        component.saveAll();
        expect(mocks.updateSettings).toHaveBeenCalledTimes(1);
        expect(mocks.updateSettings).toHaveBeenCalledWith(
            'settings-0',
            expect.objectContaining({ settings_string: 'level0: changed' }),
        );
    });

    it('never saves masked encrypted settings', () => {
        const component = createForm();
        expect(component.settingValue(3)).toContain(MASK);
        component.updateSetting(3, `${component.settingValue(3)}new: key\n`);
        component.saveAll();
        component.save(3);
        expect(mocks.updateSettings).not.toHaveBeenCalled();
        expect(mocks.notifyError).toHaveBeenCalledWith(
            'COMMON.SETTINGS_MASKED_ERROR',
        );
    });

    it('keeps unsaved edits on other levels after saving one', async () => {
        const component = createForm();
        component.updateSetting(0, 'level0: changed');
        component.updateSetting(1, 'level1: changed');
        component.save(0);
        // The 7.x call settles after more than one microtask
        await new Promise((resolve) => setTimeout(resolve));
        TestBed.tick();
        expect(component.settingDirty(0)).toBe(false);
        expect(component.settingValue(1)).toBe('level1: changed');
        expect(component.settingDirty(1)).toBe(true);
    });

    it('keeps a failed save dirty and reports the error', async () => {
        mocks.updateSettings.mockRejectedValueOnce(new Error('500'));
        const component = createForm();
        component.updateSetting(0, 'level0: changed');
        component.save(0);
        expect(component.saving()[0]).toBe(true);
        await new Promise((resolve) => setTimeout(resolve));

        expect(component.saving()[0]).toBe(false);
        expect(component.settingDirty(0)).toBe(true);
        expect(component.settingValue(0)).toBe('level0: changed');
        expect(mocks.notifyError).toHaveBeenCalledWith(
            'COMMON.SETTINGS_SAVE_ERROR',
        );
    });

    it('shows a saved level on the active item', async () => {
        const updateSettings = vi.fn();
        TestBed.overrideProvider(ActiveItemService, {
            useValue: { updateSettings },
        });
        mocks.updateSettings.mockImplementation((id, details) =>
            Promise.resolve({ ...details, id, parent_id: 'sys-1' }),
        );
        const component = createForm();
        component.updateSetting(1, 'level1: changed');

        component.save(1);
        await new Promise((resolve) => setTimeout(resolve));

        // A form that opens later reads the item, so it shows the save
        expect(updateSettings).toHaveBeenCalledWith(
            1,
            expect.objectContaining({
                parent_id: 'sys-1',
                settings_string: 'level1: changed',
            }),
        );
    });

    it('keeps the levels that saved when Save All partly fails', async () => {
        // Level 0 fails. Level 1 saves.
        mocks.updateSettings.mockImplementation((id, details) =>
            id === 'settings-0'
                ? Promise.reject(new Error('500'))
                : Promise.resolve(details),
        );
        const component = createForm();
        component.updateSetting(0, 'level0: changed');
        component.updateSetting(1, 'level1: changed');

        component.saveAll();
        await new Promise((resolve) => setTimeout(resolve));
        TestBed.tick();

        expect(component.settingDirty(0)).toBe(true);
        expect(component.settingDirty(1)).toBe(false);
        expect(component.saving()).toEqual([false, false, false, false]);
    });

    it('never saves admin settings for support users', () => {
        mocks.user = { sys_admin: false, support: true };
        const component = createForm();
        component.updateSetting(2, 'level2: replaced');
        component.save(2);
        component.saveAll();
        expect(mocks.updateSettings).not.toHaveBeenCalled();
    });

    it('masks admin settings for support users', () => {
        mocks.user = { sys_admin: false, support: true };
        const component = createForm();
        expect(component.settingValue(1)).toBe('level1: value');
        expect(component.settingValue(2)).toContain(MASK);
    });
});
