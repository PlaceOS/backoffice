import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { Component, inject, input } from '@angular/core';
import { PlaceDriverRole } from '@placeos/ts-client/compat';
import { copyText } from '../common/clipboard';
import { cleanObject, downloadFile, jsonToCsv } from '../common/general';
import { ActiveItemService } from '../common/item.service';
import { i18n } from '../common/locale.service';
import { MENU_POSITIONS } from './controls/overlay';
import { TooltipDirective } from './controls/tooltip.directive';
import { IconComponent } from './icon.component';
import { TranslatePipe } from './translate.pipe';

export interface DisplayItem {
    id: string;
    name: string;
    display_name?: string;
    custom_name?: string;
    edge_id?: string;
    tls?: boolean;
    running?: boolean;
    role?: number;
    domain?: string;
    tags?: readonly unknown[];
}

/** Extra entry for the item actions menu */
export interface ItemAction {
    label: string;
    action: () => void;
    icon: string;
    keycap?: string;
    destructive?: boolean;
}

@Component({
    selector: 'item-details',
    template: `
        <div class="flex items-center justify-between gap-2 px-4 py-2">
            <div
                class="flex max-h-[24dvh] min-w-0 flex-col gap-1.5 overflow-auto wrap-anywhere"
            >
                <div
                    name
                    class="shrink-0 text-xl font-medium select-text sm:text-2xl"
                >
                    {{
                        item()?.display_name ||
                            item()?.custom_name ||
                            item()?.name ||
                            '&lt;Unnamed&gt;'
                    }}
                </div>
                <div class="flex shrink-0 flex-wrap items-center gap-1.5">
                    <button
                        class="mono max-w-full truncate text-xs opacity-75"
                        (click)="copyID()"
                    >
                        {{ item()?.id }}
                    </button>
                    @if (driver_type) {
                        <div
                            class="bg-info text-info-content rounded-xl px-2 py-1 text-xs"
                        >
                            {{ driver_type }}
                        </div>
                    }
                    @if (domain) {
                        <div
                            class="mono bg-info text-info-content rounded-xl px-2 py-1 text-xs"
                        >
                            {{ domain }}
                        </div>
                    }
                    @for (tag of tags; track $index) {
                        <div
                            class="bg-info text-info-content rounded-xl px-2 py-1 text-xs uppercase"
                        >
                            {{ tag }}
                        </div>
                    }
                    @if (
                        item()?.running !== null &&
                        item()?.running !== undefined
                    ) {
                        <div
                            class="bg-error text-error-content rounded-xl px-2 py-1 text-xs"
                            [class.bg-success!]="item()?.running"
                            [class.text-success-content!]="item()?.running"
                        >
                            {{
                                (item()?.running
                                    ? 'COMMON.ONLINE'
                                    : 'COMMON.OFFLINE'
                                ) | translate
                            }}
                        </div>
                    }
                    @if (item()?.edge_id) {
                        <div
                            class="bg-info text-info-content rounded-xl px-2 py-1 text-xs"
                            [appTooltip]="item()?.edge_id"
                        >
                            {{ 'COMMON.EDGE' | translate }}
                        </div>
                    }
                    @if (item()?.tls) {
                        <div
                            class="bg-success text-success-content flex items-center space-x-2 rounded-xl px-2 py-1 text-xs"
                        >
                            <icon>lock</icon>
                            <div class="text">
                                {{ 'COMMON.SECURE' | translate }}
                            </div>
                        </div>
                    }
                </div>
            </div>
            <button
                icon
                default
                ripple
                [cdkMenuTriggerFor]="action_menu"
                [cdkMenuPosition]="menu_positions"
                [attr.aria-label]="'COMMON.MORE_ACTIONS' | translate"
            >
                <icon>more_vert</icon>
            </button>
        </div>
        <ng-template #action_menu>
            <div cdkMenu class="w-88 max-w-[calc(100vw-2rem)]">
                @if (canMutate(4)) {
                    <button
                        cdkMenuItem
                        class="flex items-center space-x-2"
                        aria-keyshortcuts="Alt+Shift+E"
                        (click)="editItem()"
                    >
                        <icon class="text-2xl">edit</icon>
                        <div class="flex-1">
                            {{
                                'COMMON.EDIT_TYPE' | translate: { name: type() }
                            }}
                        </div>
                        <span class="keycap" aria-hidden="true">Alt ⇧ E</span>
                    </button>
                }
                @if (canCopy()) {
                    <button
                        cdkMenuItem
                        class="flex items-center space-x-2"
                        (click)="newFromItem()"
                    >
                        <icon class="text-2xl">add</icon>
                        <div>
                            {{
                                'COMMON.CREATE_FROM_TYPE'
                                    | translate: { name: type() }
                            }}
                        </div>
                    </button>
                }
                @if (canCopy(true)) {
                    <button
                        cdkMenuItem
                        class="flex items-center space-x-2"
                        (click)="duplicateItem()"
                    >
                        <icon class="text-2xl">call_split</icon>
                        <div>
                            {{
                                'COMMON.DUPLICATE_TYPE'
                                    | translate: { name: type() }
                            }}
                        </div>
                    </button>
                }
                <button
                    cdkMenuItem
                    class="flex items-center space-x-2"
                    (click)="exportAsTSV()"
                >
                    <icon class="text-2xl">download</icon>
                    <div>
                        {{
                            'COMMON.EXPORT_TYPE_AS_TSV'
                                | translate: { name: type() }
                        }}
                    </div>
                </button>
                @for (item of extra_actions(); track item.label) {
                    <button
                        cdkMenuItem
                        class="flex items-center space-x-2"
                        (click)="item.action()"
                    >
                        <icon
                            class="text-2xl"
                            [class.text-error]="item.destructive"
                            >{{ item.icon }}</icon
                        >
                        <div class="flex-1">
                            {{ item.label | translate }}
                        </div>
                        @if (item.keycap) {
                            <span class="keycap">{{ item.keycap }}</span>
                        }
                    </button>
                }
                @if (canMutate(8)) {
                    <button
                        cdkMenuItem
                        class="flex items-center space-x-2"
                        (click)="deleteItem()"
                    >
                        <icon class="text-error text-2xl">delete</icon>
                        <div class="flex-1">
                            {{
                                'COMMON.DELETE_TYPE'
                                    | translate: { name: type() }
                            }}
                        </div>
                        <span class="keycap">⌦</span>
                    </button>
                }
            </div>
        </ng-template>
    `,
    styles: [``],
    imports: [
        TooltipDirective,
        IconComponent,
        TranslatePipe,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
    ],
})
export class ItemDetailsComponent {
    /** Menu positions with a gap from the trigger */
    public readonly menu_positions = MENU_POSITIONS;
    private _service = inject(ActiveItemService);

    public readonly type = input('system');
    public readonly item = input<DisplayItem>(undefined);
    public readonly extra_actions = input<ItemAction[]>([]);

    public readonly canMutate = (permission: number) =>
        this._service.canMutate(permission);
    public readonly canCopy = (duplicate = false) =>
        this._service.canCopy(duplicate);

    public readonly copyID = () => {
        void copyText(this.item()?.id || '', i18n('COMMON.COPIED_ID'));
    };

    /** Open modal to edit the active item */
    public readonly editItem = () => this._service.edit();
    /** Delete the active item */
    public readonly deleteItem = () => this._service.delete();
    /** Duplicate the active item */
    public readonly duplicateItem = () => this._service.duplicate();
    /** Create a new item using the current as a template */
    public readonly newFromItem = () => this._service.create(undefined, true);

    public get domain() {
        return this.item()?.domain || '';
    }

    public get tags() {
        return this.item()?.tags || [];
    }

    public get driver_type(): string {
        const item = this.item();
        if (typeof item?.role !== 'number') return '';
        switch (item?.role) {
            case PlaceDriverRole.Device:
                return i18n('DRIVERS.DEVICE');
            case PlaceDriverRole.SSH:
                return i18n('DRIVERS.SSH');
            case PlaceDriverRole.Service:
                return i18n('DRIVERS.SERVICE');
            case PlaceDriverRole.Websocket:
                return i18n('DRIVERS.WEBSOCKET');
        }
        return i18n('DRIVERS.LOGIC');
    }

    /**
     * Export the active item as a CSV
     */
    public exportAsTSV() {
        // Drop empty values, as the 6.x `toJSON` of the item did
        const item: Record<string, unknown> = cleanObject({ ...this.item() }, [
            undefined,
            null,
            '',
        ]);
        const filename = `${(item?.name as string).toLowerCase().split(' ').join('_')}.${this.type()}.tsv`;
        const ignore_keys = [
            'module_list',
            'settings',
            '_type',
            'version',
            'created_at',
        ];
        const csv_data = jsonToCsv(
            [item],
            Object.keys(item).filter((key) => ignore_keys.indexOf(key) < 0),
            '\t',
        );
        downloadFile(filename, csv_data);
    }
}
