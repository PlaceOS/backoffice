import { Dialog } from '@angular/cdk/dialog';
import { provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Module, System } from '@placeos/ts-client';
import { describe, expect, it, vi } from 'vitest';
import { newItem } from '../../app/common/placeos';
import { SystemModulesComponent } from '../../app/systems/system-modules.component';
import { SystemStateService } from '../../app/systems/system-state.service';

vi.mock('../../app/systems/system-state.service', () => ({
    SystemStateService: class {},
}));

describe('SystemModulesComponent', () => {
    it('moves modules in a draft, and saves the order once', async () => {
        const system = newItem(System, {
            id: 'sys-1',
            modules: ['mod-1', 'mod-2', 'mod-3'],
        });
        const modules = signal(
            system.modules.map((id) => newItem(Module, { id })),
        );
        const reorderModules = vi.fn(async () => true);
        TestBed.configureTestingModule({
            providers: [
                provideZonelessChangeDetection(),
                { provide: Dialog, useValue: {} },
                {
                    provide: SystemStateService,
                    useValue: {
                        item: signal(system),
                        loading: signal({}),
                        modules,
                        debug_state: signal({}),
                        module_bindings: signal(['A_1', 'B_1', 'C_1']),
                        active_item: system,
                        reorderModules,
                    },
                },
            ],
        });
        const component = TestBed.runInInjectionContext(
            () => new SystemModulesComponent(),
        );
        const ids = () => component.shown_modules().map((_) => _.id);

        // Two keyboard moves of the first module
        component.drop([0, 1]);
        component.drop([1, 2]);
        expect(ids()).toEqual(['mod-2', 'mod-3', 'mod-1']);
        expect(component.binding_of()['mod-1']).toBe('A_1');
        expect(reorderModules).not.toHaveBeenCalled();

        await component.saveOrder();
        expect(reorderModules).toHaveBeenCalledTimes(1);
        expect(reorderModules).toHaveBeenCalledWith([
            'mod-2',
            'mod-3',
            'mod-1',
        ]);
        expect(component.module_order()).toBe(null);
    });
});
