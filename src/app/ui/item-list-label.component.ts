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
        '[class.compact]': 'compact()',
        '(focus)': 'pointer_selected = false',
        '(click)': 'pointer_selected = $event.detail > 0',
        '(keydown.arrowleft)': 'scrollText($event, -1)',
        '(keydown.arrowright)': 'scrollText($event, 1)',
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
        } @else if (compact() && route() === 'zones') {
            <icon class="zone-icon" aria-hidden="true">{{ zone_icon() }}</icon>
        }
        <div class="min-w-0 flex-1">
            <strong tabindex="-1" [title]="name()">{{ name() }}</strong>
            @if (route() === 'zones') {
                <small tabindex="-1">
                    @if (!compact() || !row.parent_id) {
                        <span class="mono">{{ row.id }}</span>
                    }
                    @if (row.parent_id) {
                        @if (!compact()) {
                            ·
                        }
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
                <small tabindex="-1" [title]="detail()">{{ detail() }}</small>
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
        @if (!compact()) {
            <icon class="text-muted" aria-hidden="true">chevron_right</icon>
        }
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
            :host(.compact) small {
                margin-top: 2px;
            }
            .zone-icon {
                color: var(--muted);
            }
            :host([aria-current]) .zone-icon {
                color: inherit;
            }
            icon {
                flex: none;
                font-size: var(--icon-size);
            }
        `,
    ],
})
export class ItemListLabelComponent {
    // A pointer click leaves the arrow keys available for detail tab shortcuts.
    protected pointer_selected = false;
    public readonly item = input.required<ListItem>();
    public readonly route = input.required<string>();
    public readonly compact = input(false);
    public readonly zone_icon = computed(() => {
        const tags = this.item().tags;
        if (tags?.includes('level')) return 'layers';
        if (tags?.includes('building')) return 'domain';
        if (tags?.includes('region')) return 'public';
        if (tags?.includes('org')) return 'corporate_fare';
        return 'label';
    });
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
        if (this.route() === 'zones' || this._hide_extra_id())
            messages.push(this.item().id);
        return messages.join(' · ');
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
    private readonly _hide_extra_id = computed(() => {
        const row = this.item();
        return (
            this.compact() &&
            row.name !== this.name() &&
            !!row.name &&
            this._extra() === row.id
        );
    });
    public readonly detail = computed(() => {
        const row = this.item();
        if (this._hide_extra_id()) return row.name;
        const extra = this._extra();
        return row.name && row.name !== this.name()
            ? `${row.name} · ${extra}`
            : extra;
    });

    /** Let keyboard users pan the same text as touch users without leaving the link. */
    public scrollText(event: Event, direction: number) {
        if (this.pointer_selected) return;
        for (const line of this._element.nativeElement.querySelectorAll(
            'strong, small',
        )) {
            if (line.scrollWidth <= line.clientWidth) continue;
            event.preventDefault();
            event.stopPropagation();
            line.scrollBy(direction * line.clientWidth * 0.8, 0);
        }
    }

    private readonly _extra = computed(() => {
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
    });
}
