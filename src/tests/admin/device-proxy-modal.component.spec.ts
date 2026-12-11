import { DIALOG_DATA } from '@angular/cdk/dialog';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
    DeviceProxyModalComponent,
    type DeviceProxyModalData,
} from '../../app/admin/device-proxies/device-proxy-modal.component';
import {
    parseImagePayload,
    readResult,
} from '../../app/admin/device-proxies/device-proxy-test-modal.component';
import type { DeviceProxy } from '../../app/admin/device-proxies/device-proxy.utilities';
import type { DialogEvent } from '../../app/common/types';

const mocks = vi.hoisted(() => ({ notifyError: vi.fn() }));

vi.mock('../../app/common/notifications', () => ({
    notifyError: mocks.notifyError,
}));

const DOMAIN = { id: 'authority-1', name: 'Place' };

const PROXY: DeviceProxy = {
    id: 'proxy-1',
    authority_id: 'authority-1',
    slug: 'rhombus-cam',
    name: 'Rhombus cameras',
    description: '',
    auth_type: 'header',
    secret_keys: ['header', 'lagSeconds', 'value'],
    script: 'export default async () => ({ ttl: 0 });',
    verify_tls: true,
    created_at: 1,
    updated_at: 1,
};

async function createModal(data: Partial<DeviceProxyModalData> = {}) {
    await TestBed.configureTestingModule({
        imports: [DeviceProxyModalComponent],
        providers: [
            { provide: DIALOG_DATA, useValue: { domain: DOMAIN, ...data } },
        ],
    })
        .overrideComponent(DeviceProxyModalComponent, {
            set: { template: '' },
        })
        .compileComponents();
    const fixture = TestBed.createComponent(DeviceProxyModalComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    const events: DialogEvent[] = [];
    component.event.subscribe((event) => events.push(event));
    const setModel = (
        changes: Partial<ReturnType<typeof component.formModel>>,
    ) => {
        component.formModel.update((model) => ({ ...model, ...changes }));
        fixture.detectChanges();
    };
    return { fixture, component, events, setModel };
}

describe('DeviceProxyModalComponent', () => {
    beforeEach(() => vi.clearAllMocks());

    it('takes the slug of a new proxy from its name until the slug is typed', async () => {
        const { component, setModel } = await createModal();

        setModel({ name: 'Rhombus Cameras' });
        expect(component.formModel().slug).toBe('rhombus-cameras');

        component.slug_edited.set(true);
        setModel({ slug: 'rhombus-cam', name: 'Rhombus EU' });
        expect(component.formModel().slug).toBe('rhombus-cam');
    });

    it('adds the secrets of the auth type, and needs them without a script', async () => {
        const { component, events, setModel } = await createModal();

        setModel({ name: 'Camera', auth_type: 'header' });
        expect(component.secret_rows().map(({ key }) => key)).toEqual([
            'header',
            'value',
        ]);
        await component.save();
        expect(events).toHaveLength(0);
        expect(mocks.notifyError).toHaveBeenCalled();

        component.setSecret(0, 'value', 'x-auth-apikey');
        component.setSecret(1, 'value', 'KEY');
        await component.save();
        expect(events[0].metadata).toEqual({
            name: 'Camera',
            slug: 'camera',
            description: '',
            auth_type: 'header',
            verify_tls: true,
            secrets: { header: 'x-auth-apikey', value: 'KEY' },
        });
    });

    it('keeps the stored secrets of an edit, unless they are replaced', async () => {
        const { component, events } = await createModal({ proxy: PROXY });

        await component.save();
        expect(events[0].metadata).not.toHaveProperty('secrets');
        expect(events[0].metadata).toEqual(
            expect.objectContaining({
                slug: 'rhombus-cam',
                script: PROXY.script,
            }),
        );

        component.startReplacingSecrets();
        expect(component.secret_rows().map(({ key }) => key)).toEqual([
            'header',
            'value',
            'lagSeconds',
        ]);
        component.setSecret(0, 'value', 'x-auth-apikey');
        component.setSecret(1, 'value', 'KEY');
        await component.save();
        expect(events[1].metadata).toEqual(
            expect.objectContaining({
                secrets: {
                    header: 'x-auth-apikey',
                    value: 'KEY',
                    lagSeconds: '',
                },
            }),
        );
    });

    it('removes the script of an edit when it is cleared', async () => {
        const { component, events } = await createModal({ proxy: PROXY });

        component.clearScript();
        await component.save();

        expect(events[0].metadata).toEqual(
            expect.objectContaining({ script: '' }),
        );
    });

    it('does not save a script with an error', async () => {
        const { component, events, setModel } = await createModal({
            proxy: PROXY,
        });

        setModel({ script: 'const run = () => ({});' });
        expect(component.script_issues().map(({ key }) => key)).toEqual([
            'ADMIN.DEVICE_PROXIES_SCRIPT_NO_DEFAULT',
        ]);
        await component.save();

        expect(events).toHaveLength(0);
        expect(mocks.notifyError).toHaveBeenCalledWith(
            'ADMIN.DEVICE_PROXIES_FIX_ERRORS',
        );
    });
});

describe('device proxy test results', () => {
    it('reads the image of the image route', () => {
        expect(
            parseImagePayload(
                JSON.stringify({
                    type: 'image',
                    mimeType: 'image/jpeg',
                    data: 'AAEC',
                }),
            ),
        ).toBe('data:image/jpeg;base64,AAEC');
        expect(parseImagePayload('{"error":"script failed"}')).toBeNull();
        expect(parseImagePayload('not json')).toBeNull();
    });

    it('shows the start of a text response', async () => {
        const response = new Response(
            JSON.stringify({ error: 'script failed: no rhombus frame' }),
            {
                status: 502,
                statusText: 'Bad Gateway',
                headers: { 'content-type': 'application/json' },
            },
        );

        const result = await readResult(response, 12.4);

        expect(result).toEqual({
            status: 502,
            status_text: 'Bad Gateway',
            content_type: 'application/json',
            bytes: 43,
            duration_ms: 12,
            text: '{"error":"script failed: no rhombus frame"}',
        });
    });
});
