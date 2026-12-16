import { AsyncPipe } from '@angular/common';
import { Component, computed, ElementRef, inject, input } from '@angular/core';
import { PlaceDriverRole } from '@placeos/ts-client/compat';
import { i18n } from '../common/locale.service';
import { IconComponent } from './icon.component';
import type { DisplayItem } from './item-details.component';
import { ResourceNamePipe } from './pipes/resource-name.pipe';
import { TranslatePipe } from './translate.pipe';
import { UserAvatarComponent } from './user-avatar.component';

interface ListItem extends DisplayItem, Record<string, unknown> {
    email?: string;
    map_id?: string;
    zones?: readonly string[];
    has_runtime_error?: boolean;
    update_available?: boolean;
    commit?: string;
    update_info?: { commit?: string };
    parent_id?: string;
    deleted?: boolean;
    uri?: string;
    ip?: string;
    control_system_id?: string;
    control_system?: { name?: string };
    repo_type?: string;
}

/** Keep picker and sidebar names in step with the details header. */
@Component({
    selector: 'a[item-list-label]',
    host: {
        '(keydown.arrowleft)': 'scrollText(-1)',
        '(keydown.arrowright)': 'scrollText(1)',
    },
    imports: [
        AsyncPipe,
        ResourceNamePipe,
        TranslatePipe,
        IconComponent,
        UserAvatarComponent,
    ],
    template: `
        @let row = item();
        @if (route() === 'users') {
            <a-user-avatar [user]="row" aria-hidden="true" />
        }
        <div class="min-w-0 flex-1">
            <strong [title]="name()">{{ name() }}</strong>
            @if (route() === 'zones') {
                <small>
                    <span class="mono">{{ row.id }}</span>
                    @if (row.parent_id) {
                        ·
                        {{
                            (row.parent_id | resourceName: 'zone' | async) ||
                                row.parent_id
                        }}
                    }
                    @if (row.name && row.name !== name()) {
                        · {{ row.name }}
                    }
                </small>
            } @else {
                <small [title]="detail()">{{ detail() }}</small>
            }
        </div>
        @if (route() === 'users' && row.deleted) {
            <span status-pill="error">{{ 'USERS.DELETED' | translate }}</span>
        }
        @if (update_available()) {
            <icon class="text-info" aria-hidden="true">new_releases</icon>
        }
        @if (zone_issue()) {
            <icon class="text-warning" aria-hidden="true"
                >brightness_alert</icon
            >
        }
        @if (row.has_runtime_error) {
            <icon class="text-error" aria-hidden="true">error</icon>
        }
        <icon class="text-muted" aria-hidden="true">chevron_right</icon>
    `,
    styles: [
        `
            :host {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: var(--control-text);
            }
            /* Virtual rows have a fixed height. Allow touch scrolling to read long values. */
            strong,
            small {
                display: block;
                overflow-x: auto;
                white-space: nowrap;
                scrollbar-width: none;
            }
            strong {
                font-weight: 500;
                line-height: 1.25;
            }
            small {
                color: var(--muted);
                font: var(--font-caption);
                line-height: 1.25;
                margin-top: 4px;
            }
            icon {
                flex: none;
                font-size: 1.125rem;
            }
        `,
    ],
})
export class ItemListLabelComponent {
    public readonly item = input.required<ListItem>();
    public readonly route = input.required<string>();
    private readonly _element =
        inject<ElementRef<HTMLAnchorElement>>(ElementRef);
    public readonly update_available = computed(() => {
        const row = this.item();
        return row.update_available && row.commit !== row.update_info?.commit;
    });
    public readonly tooltip = computed(() => {
        const messages: string[] = [];
        if (this.update_available())
            messages.push(i18n('COMMON.UPDATE_AVAILABLE'));
        if (this.zone_issue())
            messages.push(
                i18n(
                    this.route() === 'systems'
                        ? 'SYSTEMS.MISCONFIGURED'
                        : 'ZONES.MISCONFIGURED',
                ),
            );
        if (this.item().has_runtime_error) messages.push(i18n('MODULES.ERROR'));
        return (
            messages.join(' · ') ||
            (this.route() === 'zones' ? this.item().id : '')
        );
    });
    public readonly zone_issue = computed(() => {
        const row = this.item();
        // Quick count for organisation, building and level. The Systems Zones tab checks the tags.
        if (this.route() === 'systems')
            return !!(row.email || row.map_id) && (row.zones?.length ?? 0) < 3;
        return (
            this.route() === 'zones' &&
            !row.parent_id &&
            row.tags?.some(
                (tag) =>
                    tag === 'level' || tag === 'building' || tag === 'region',
            )
        );
    });
    public readonly name = computed(() => {
        const row = this.item();
        return row.display_name || row.custom_name || row.name || '<Unnamed>';
    });
    public readonly detail = computed(() => {
        const row = this.item();
        const extra = this._extra();
        return row.name && row.name !== this.name()
            ? `${row.name} · ${extra}`
            : extra;
    });

    /** Let keyboard users pan the same text as touch users without leaving the link. */
    public scrollText(direction: number) {
        for (const line of this._element.nativeElement.querySelectorAll(
            'strong, small',
        )) {
            line.scrollBy(direction * line.clientWidth * 0.8, 0);
        }
    }

    private _extra() {
        const row = this.item();
        if (this.route() === 'modules') {
            if (row.role === PlaceDriverRole.Service) return row.uri || row.id;
            if (row.role === PlaceDriverRole.Logic)
                return (
                    [row.control_system?.name, row.control_system_id]
                        .filter(Boolean)
                        .join(' | ') || row.id
                );
            return row.ip || row.id;
        }
        if (this.route() === 'users') return row.email || row.id;
        if (this.route() === 'repositories') return row.repo_type || row.id;
        return row.id;
    }
}
