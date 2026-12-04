import { Clipboard } from '@angular/cdk/clipboard';
import { Component, computed, inject, resource } from '@angular/core';
import { domains, type User } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';

import { RouterLink } from '@angular/router';
import { ActiveItemService } from '../common/item.service';
import { i18n } from '../common/locale.service';
import { notifySuccess } from '../common/notifications';
import { ItemTimestampsComponent } from '../ui/item-timestamps.component';
import { TranslatePipe } from '../ui/translate.pipe';

@Component({
    selector: 'user-about',
    template: `
        <section class="mb-4 flex flex-wrap items-center gap-2 px-4 py-4">
            @if (item?.deleted) {
                <span
                    class="bg-error text-error-content rounded-full px-3 py-1 text-sm"
                >
                    {{ 'USERS.DELETED' | translate }}
                </span>
            }
            <div
                class="border-base-300 flex items-center space-x-2 rounded-3xl border p-2"
            >
                <div class="px-2">{{ 'USERS.ROLE_SUPPORT' | translate }}</div>
                <div
                    class="rounded-2xl px-2 py-1 text-xs select-text"
                    [class.bg-success]="item?.support === true"
                    [class.text-success-content]="item?.support === true"
                    [class.bg-error]="item?.support !== true"
                    [class.text-error-content]="item?.support !== true"
                >
                    {{
                        (item?.support === true
                            ? 'COMMON.TRUE'
                            : 'COMMON.FALSE'
                        ) | translate
                    }}
                </div>
            </div>
            <div
                class="border-base-300 flex items-center space-x-2 rounded-3xl border p-2"
            >
                <div class="px-2">{{ 'USERS.ROLE_ADMIN' | translate }}</div>
                <div
                    class="rounded-2xl px-2 py-1 text-xs select-text"
                    [class.bg-success]="item?.sys_admin === true"
                    [class.text-success-content]="item?.sys_admin === true"
                    [class.bg-error]="item?.sys_admin !== true"
                    [class.text-error-content]="item?.sys_admin !== true"
                >
                    {{
                        (item?.sys_admin === true
                            ? 'COMMON.TRUE'
                            : 'COMMON.FALSE'
                        ) | translate
                    }}
                </div>
            </div>
        </section>
        <section class="mb-4 flex space-x-2 px-4">
            <div
                class="border-base-200 grid w-1/3 flex-1 gap-2 rounded-sm border p-4"
                [style.gridTemplateColumns]="'5.5rem auto'"
            >
                <div class="flex items-center text-sm font-medium">
                    {{ 'COMMON.FIELD_EMAIL' | translate }}
                </div>
                <div>
                    <a
                        class="mono truncate text-sm underline select-text"
                        [href]="'mailto:' + item?.email"
                    >
                        {{ item?.email }}
                    </a>
                </div>
                @if (item?.department) {
                    <div class="flex items-center text-sm font-medium">
                        {{ 'USERS.FIELD_DEPARTMENT' | translate }}
                    </div>
                    <div class="select-text">{{ item?.department }}</div>
                }
                @let domain_value = domain();
                @if (domain_value) {
                    <div class="flex items-center text-sm font-medium">
                        {{ 'USERS.AUTHORITY_ID' | translate }}
                    </div>
                    <div class="mono text-sm">
                        <a
                            [routerLink]="['/domains', item?.authority_id]"
                            class="underline select-text"
                        >
                            {{ domain_value.name }} ({{ domain_value.domain }})
                        </a>
                    </div>
                }
                <div class="flex items-center text-sm font-medium" for="groups">
                    {{ 'USERS.FIELD_GROUPS' | translate }}
                </div>
                @if (item.groups?.length) {
                    <div class="-mx-1 flex flex-wrap">
                        @for (group of item.groups; track group) {
                            <button
                                ripple
                                class="mono bg-base-200 m-1 rounded-sm px-2 py-1 text-[0.625rem] select-text"
                                (click)="copyGroup(group)"
                            >
                                {{ group }}
                            </button>
                        }
                    </div>
                } @else {
                    <div class="opacity-30">
                        {{ 'USERS.NO_GROUPS' | translate }}
                    </div>
                }
                <!-- The API sends no update time for a user -->
                <item-timestamps [created_at]="item.created_at" />
            </div>
        </section>
    `,
    styles: [
        `
            :host {
                width: 100%;
                height: 100%;
            }
        `,
    ],
    imports: [ItemTimestampsComponent, TranslatePipe, RouterLink],
})
export class UserAboutComponent {
    private _service = inject(ActiveItemService);
    private _clipboard = inject(Clipboard);

    private readonly _domain = resource({
        params: () => this._service.activeOf('users')?.authority_id,
        loader: async ({ params: id, abortSignal }) =>
            id
                ? domains
                      .show({ id }, { signal: abortSignal })
                      .then(orThrow)
                      .catch(() => null)
                : null,
    });
    public readonly domain = computed(() => this._domain.value() || null);

    public get item(): User {
        // An empty user when none is active, so the template can read its fields
        return this._service.activeOf('users') || ({} as User);
    }

    public copyGroup(group: string) {
        this._clipboard.copy(group);
        notifySuccess(i18n('USERS.GROUP_COPIED'));
    }
}
