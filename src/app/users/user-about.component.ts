import { Component, computed, inject, resource } from '@angular/core';
import { domains, type User } from '@placeos/ts-client';
import { orThrow } from '@placeos/ts-client/compat';

import { RouterLink } from '@angular/router';
import { copyText } from '../common/clipboard';
import { ActiveItemService } from '../common/item.service';
import { i18n } from '../common/locale.service';
import { ItemTimestampsComponent } from '../ui/item-timestamps.component';
import { TranslatePipe } from '../ui/translate.pipe';

@Component({
    selector: 'user-about',
    template: `
        <section class="flex flex-wrap items-center gap-4 p-4">
            @if (item?.deleted) {
                <span status-pill="error">
                    {{ 'USERS.DELETED' | translate }}
                </span>
            }
            <div class="flex items-center gap-2">
                <div class="record-label">
                    {{ 'USERS.ROLE_SUPPORT' | translate }}
                </div>
                <div
                    class="select-text"
                    [attr.status-pill]="item?.support === true ? 'success' : ''"
                >
                    {{
                        (item?.support === true
                            ? 'COMMON.TRUE'
                            : 'COMMON.FALSE'
                        ) | translate
                    }}
                </div>
            </div>
            <div class="flex items-center gap-2">
                <div class="record-label">
                    {{ 'USERS.ROLE_ADMIN' | translate }}
                </div>
                <div
                    class="select-text"
                    [attr.status-pill]="
                        item?.sys_admin === true ? 'success' : ''
                    "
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
            <div class="record-fields flex-1">
                <div class="record-label">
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
                    <div class="record-label">
                        {{ 'USERS.FIELD_DEPARTMENT' | translate }}
                    </div>
                    <div class="select-text">{{ item?.department }}</div>
                }
                @let domain_value = domain();
                @if (domain_value) {
                    <div class="record-label">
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
                <div class="record-label" for="groups">
                    {{ 'USERS.FIELD_GROUPS' | translate }}
                </div>
                @if (item.groups?.length) {
                    <div class="-mx-1 flex flex-wrap">
                        @for (group of item.groups; track group) {
                            <button
                                ripple
                                tag
                                class="mono m-1 max-w-full whitespace-normal select-text"
                                (click)="copyGroup(group)"
                            >
                                {{ group }}
                            </button>
                        }
                    </div>
                } @else {
                    <div class="text-muted">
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
        void copyText(group, i18n('USERS.GROUP_COPIED'));
    }
}
