import { Dialog } from '@angular/cdk/dialog';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import {
    Component,
    computed,
    effect,
    inject,
    linkedSignal,
    signal,
    untracked,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { type Module, modules as modules_v7 } from '@placeos/ts-client';
import {
    orThrow,
    orThrowPage,
    PlaceDriverRole,
} from '@placeos/ts-client/compat';
import { describeError } from '../common/errors';
import { moveItemInArray } from '../common/general';
import { i18n } from '../common/locale.service';
import { notifyError, notifySuccess } from '../common/notifications';
import { AppLink } from '../common/types';
import {
    MODULE_STATUS_TONES,
    moduleStatus,
} from '../modules/modules.utilities';
import {
    ModuleStateModalData,
    ViewModuleStateModalComponent,
} from '../overlays/view-module-state.component';
import { BindingDirective } from '../ui/binding.directive';
import { ContextMenuComponent } from '../ui/context-menu.component';
import { MENU_POSITIONS } from '../ui/controls/overlay';
import { ProgressBarComponent } from '../ui/controls/progress-bar.component';
import { TooltipDirective } from '../ui/controls/tooltip.directive';
import { ItemSearchFieldComponent } from '../ui/custom-fields/item-search-field.component';
import { ExecuteMethodFieldComponent } from '../ui/custom-fields/system-exec/execute-method-field.component';
import { IconComponent } from '../ui/icon.component';
import { ModuleRuntimeErrorsModalComponent } from '../ui/module-runtime-errors-modal.component';
import { SimpleTableComponent } from '../ui/simple-table.component';
import { TranslatePipe } from '../ui/translate.pipe';
import { SystemStateService } from './system-state.service';

@Component({
    selector: 'system-modules',
    template: `
        @if (item) {
            @if (item.id && item.modules && !hide_exec) {
                <section exec class="p-4">
                    <h3
                        class="bg-base-200 mb-2 w-full rounded-sm p-4 text-lg font-medium"
                    >
                        {{ 'COMMON.EXECUTE_COMMAND' | translate }}
                    </h3>
                    <execute-method-field
                        [system]="item_signal()"
                        [system_modules]="modules()"
                    />
                </section>
            }
            <h3
                class="bg-base-200 mx-auto mb-2 flex w-[calc(100%-2rem)] items-center justify-between gap-2 rounded-sm py-2 pr-2 pl-4 text-lg font-medium"
            >
                {{ 'SYSTEMS.MODULE_LIST' | translate }}
                <button
                    icon
                    default
                    ripple
                    class="shrink-0"
                    [appTooltip]="
                        'SYSTEMS.SORT_MODULES_BY_CLASS_TOOLTIP' | translate
                    "
                    appTooltipPosition="left"
                    (click)="sortByType()"
                >
                    <icon class="text-2xl">sort</icon>
                </button>
            </h3>
            <section add-module class="flex w-full flex-wrap gap-2 px-4">
                <item-search-field
                    class="h-12 w-full grow sm:w-auto sm:flex-1"
                    label="module"
                    [placeholder]="'SYSTEMS.FIND_MODULE' | translate"
                    [query_fn]="query_fn"
                    [exclude]="exclude_fn"
                    [ngModel]="null"
                    (ngModelChange)="new_module.set($event.id)"
                />
                <button
                    btn
                    ripple
                    class="h-11 w-40 flex-1 sm:w-32 sm:flex-none"
                    [disabled]="!new_module()"
                    (click)="addModule()"
                >
                    {{ 'COMMON.ADD_EXISTING' | translate }}
                </button>
                <button
                    btn
                    ripple
                    class="h-11 w-40 flex-1 sm:w-32 sm:flex-none"
                    (click)="newModule()"
                >
                    {{ 'COMMON.ADD_NEW' | translate }}
                </button>
            </section>
            <section device-list class="min-h-[calc(100%-20rem)] p-4">
                <app-progress-bar
                    mode="indeterminate"
                    class="w-full"
                    [class.invisible]="!loading().modules"
                />
                @if (module_order()) {
                    <div module-order class="mb-2 flex items-center gap-2">
                        <button
                            btn
                            ripple
                            class="inverse flex-1"
                            (click)="module_order.set(null)"
                        >
                            {{ 'COMMON.CLEAR' | translate }}
                        </button>
                        <button btn ripple class="flex-1" (click)="saveOrder()">
                            {{ 'SYSTEMS.MODULE_ORDER_SAVE' | translate }}
                        </button>
                    </div>
                }
                <ng-template #context_menu>
                    <div cdkMenu>
                        @if (menu_item()) {
                            @for (
                                m_item of menu_item().running
                                    ? menu_options
                                    : offline_options;
                                track m_item
                            ) {
                                <button
                                    cdkMenuItem
                                    [disabled]="
                                        m_item.enable_on &&
                                        !menu_item()[m_item.enable_on]
                                    "
                                    (click)="
                                        handleContextEvent(m_item, menu_item())
                                    "
                                >
                                    <div class="flex items-center space-x-2">
                                        <icon
                                            class="text-xl"
                                            [icon]="m_item.icon"
                                        />
                                        <div class="text">
                                            {{ m_item.name | translate }}
                                        </div>
                                    </div>
                                </button>
                            }
                        }
                    </div>
                </ng-template>
                <!--
                    Scrolls sideways without padding, so the pinned actions
                    column is at the edge and rows do not show past it
                -->
                <div
                    [context-menu]="context_menu"
                    (contextmenu)="menu_item.set(active_item())"
                    class="overflow-x-auto"
                    [class.pointer-events-none]="loading().modules"
                    [class.opacity-60]="loading().modules"
                >
                    <simple-table
                        class="block text-sm"
                        [data]="shown_modules"
                        (enter_row)="setActive($event)"
                        [columns]="[
                            {
                                key: 'state',
                                name: 'SYSTEMS.MODULE_FIELD_STATE' | translate,
                                content: state_template,
                                size: '6.5rem',
                            },
                            {
                                key: 'name',
                                name: 'SYSTEMS.MODULE_FIELD_NAME' | translate,
                                content: name_template,
                                size: '1fr',
                            },
                            {
                                key: 'type',
                                priority: 0,
                                name: 'SYSTEMS.MODULE_FIELD_TYPE' | translate,
                                content: type_template,
                                size: '9.5rem',
                            },
                            {
                                key: 'notes',
                                name: 'COMMON.NOTES' | translate,
                                content: notes_template,
                                size: 'minmax(10rem, 1fr)',
                                priority: 2,
                            },
                            {
                                key: 'url',
                                name:
                                    'SYSTEMS.MODULE_FIELD_ADDRESS' | translate,
                                content: url_template,
                                size: 'minmax(11rem, 1fr)',
                                priority: 1,
                            },
                            {
                                key: 'actions',
                                priority: -1,
                                sticky: 'end',
                                name: 'COMMON.ACTIONS' | translate,
                                hide_name: true,
                                size: '6.5rem',
                                content: actions_template,
                            },
                        ]"
                        [can_reorder]="true"
                        [color]="colors()"
                        (ondrop)="drop($event)"
                        [empty_message]="
                            'SYSTEMS.MODULE_LIST_EMPTY' | translate
                        "
                    />
                </div>
                <ng-template #state_template let-row="row" let-index="index">
                    <!-- Colour alone does not show the state, so name it -->
                    @let status = moduleStatus(row);
                    <button
                        binding
                        [sys]="item.id"
                        [mod]="binding_of()[row.id]"
                        bind="connected"
                        [(model)]="row.connected"
                        class="ml-4"
                        [attr.status-pill]="status_tones[status]"
                        [attr.pulse]="
                            status === 'MODULES.STATUS_WAITING' ? '' : null
                        "
                        (click)="setActive(index)"
                        [cdkMenuTriggerFor]="context_menu"
                        (cdkMenuOpened)="menu_item.set(row)"
                        [cdkMenuPosition]="menu_positions"
                        [attr.aria-label]="
                            'MODULES.STATUS_LABEL'
                                | translate: { status: status | translate }
                        "
                    >
                        {{ status | translate }}
                    </button>
                </ng-template>
                <ng-template #name_template let-row="row">
                    <div
                        class="flex max-w-full flex-col items-start overflow-hidden px-4 py-2 leading-snug"
                    >
                        <a
                            class="max-w-full font-medium wrap-anywhere underline"
                            [routerLink]="['/modules', row.id]"
                        >
                            {{ row.driver?.name || row.name }}
                        </a>
                        <div
                            class="flex max-w-full flex-wrap items-center gap-1.5"
                        >
                            <span class="truncate font-mono text-xs opacity-60">
                                {{ binding_of()[row.id] }}
                            </span>
                            @if (row.edge_id) {
                                <a
                                    tag="info"
                                    class="font-medium"
                                    [appTooltip]="row.edge_id"
                                    [attr.aria-label]="
                                        ('COMMON.EDGE' | translate) +
                                        ' ' +
                                        row.edge_id
                                    "
                                    [routerLink]="[
                                        '/admin',
                                        'edge',
                                        row.edge_id,
                                    ]"
                                >
                                    <icon class="text-xs">router</icon>
                                    {{ 'COMMON.EDGE' | translate }}
                                </a>
                            }
                            <!-- The row tint alone does not show the error -->
                            @if (row.has_runtime_error) {
                                <button
                                    tag="error"
                                    type="button"
                                    class="font-medium"
                                    (click)="viewRuntimeError(row)"
                                >
                                    {{ 'MODULES.RUNTIME_ERROR' | translate }}
                                </button>
                            }
                        </div>
                    </div>
                </ng-template>
                <ng-template #type_template let-row="row">
                    <div class="flex items-center gap-2 px-4">
                        <input
                            type="checkbox"
                            role="switch"
                            class="block shrink-0"
                            [disabled]="!row.running"
                            [checked]="debugging()[row.id]"
                            [attr.aria-label]="
                                ('SYSTEMS.MODULE_FIELD_DEBUG' | translate) +
                                ': ' +
                                (row.driver?.name || row.name)
                            "
                            [appTooltip]="
                                (debugging()[row.id]
                                    ? 'SYSTEMS.DEBUG_DISABLE'
                                    : 'SYSTEMS.DEBUG_ENABLE'
                                ) | translate
                            "
                            (change)="toggleDebug(row)"
                            [class.opacity-30]="!row.running"
                        />
                        <span tag>
                            {{ driver_type(row.role || row.driver?.role) }}
                        </span>
                    </div>
                </ng-template>
                <ng-template #notes_template let-row="row">
                    <!-- Notes of the module, or its ID when it has no notes -->
                    <div class="min-w-0 truncate px-4 py-2 text-xs">
                        @if (row.notes) {
                            <span [title]="row.notes">{{ row.notes }}</span>
                        } @else {
                            <span class="font-mono opacity-60">
                                {{ row.id }}
                            </span>
                        }
                    </div>
                </ng-template>
                <ng-template #url_template let-row="row">
                    @if (row.ip || row.uri) {
                        <div class="flex min-w-0 items-center gap-1 px-4 py-2">
                            @if (row.tls) {
                                <icon
                                    tls
                                    class="shrink-0 text-base"
                                    [appTooltip]="'COMMON.TLS' | translate"
                                >
                                    lock
                                </icon>
                            } @else {
                                <icon
                                    no-tls
                                    class="shrink-0 text-base"
                                    [appTooltip]="'COMMON.NO_TLS' | translate"
                                >
                                    lock_open_right
                                </icon>
                            }
                            <a
                                [href]="
                                    row.ip
                                        ? (row.tls ? 'https://' : 'http://') +
                                          row.ip
                                        : row.uri
                                "
                                target="_blank"
                                class="truncate font-mono text-xs underline"
                            >
                                {{ row.ip || row.uri }}
                            </a>
                        </div>
                    }
                </ng-template>
                <ng-template #actions_template let-i="index" let-row="row">
                    <div class="mx-auto flex items-center gap-1 px-2 py-1">
                        <button
                            icon
                            default
                            ripple
                            (click)="editModule(row)"
                            [attr.aria-label]="
                                ('COMMON.EDIT' | translate) +
                                ': ' +
                                (row.driver?.name || row.name)
                            "
                        >
                            <icon>edit</icon>
                        </button>
                        <button
                            icon
                            default
                            ripple
                            (click)="setActive(i)"
                            [cdkMenuTriggerFor]="context_menu"
                            (cdkMenuOpened)="menu_item.set(row)"
                            [cdkMenuPosition]="menu_positions"
                            [attr.aria-label]="
                                ('COMMON.MORE_ACTIONS' | translate) +
                                ': ' +
                                (row.driver?.name || row.name)
                            "
                        >
                            <icon>more_vert</icon>
                        </button>
                    </div>
                </ng-template>
            </section>
        }
    `,
    styles: [
        `
            button[btn] {
                min-width: 8rem;
            }

            button .text {
                margin-left: 1rem;
            }

            [tls] {
                color: var(--success);
            }
            /* Faded, so the many plain TCP devices do not look like errors */
            [no-tls] {
                color: color-mix(in srgb, var(--error) 55%, transparent);
            }
        `,
    ],
    imports: [
        ProgressBarComponent,
        TooltipDirective,
        CdkMenu,
        CdkMenuItem,
        CdkMenuTrigger,
        IconComponent,
        TranslatePipe,
        SimpleTableComponent,
        ExecuteMethodFieldComponent,
        BindingDirective,
        ContextMenuComponent,
        RouterModule,
        ItemSearchFieldComponent,
        FormsModule,
    ],
})
export class SystemModulesComponent {
    /** Menu positions with a gap from the trigger */
    public readonly menu_positions = MENU_POSITIONS;
    private _service = inject(SystemStateService);
    private _dialog = inject(Dialog);

    /** Store for ID of new module to add to system */
    public readonly new_module = signal('');
    /** Whether to show exec block */
    public hide_exec: boolean;

    public readonly active_item = signal<Module>(null);
    /**
     * Module of the open menu. Set when the menu opens, so hovering another
     * row while it is open does not change it
     */
    public readonly menu_item = signal<Module>(null);

    public readonly item_signal = this._service.item;
    private readonly _item_id = computed(() => this.item_signal()?.id);
    public readonly loading = this._service.loading;
    public readonly modules = this._service.modules;
    public readonly status_tones = MODULE_STATUS_TONES;
    public readonly moduleStatus = moduleStatus;
    public readonly debugging = this._service.debug_state;
    public readonly bindings = this._service.module_bindings;

    /**
     * Module ids in the order the user set, not saved yet. Null when the
     * order did not change. A new module list drops the draft
     */
    public readonly module_order = linkedSignal<Module[], string[] | null>({
        source: this.modules,
        computation: () => null,
    });
    /** Modules in the order the table shows */
    public readonly shown_modules = computed(() => {
        const modules = this.modules();
        const order = this.module_order();
        if (!order) return modules;
        return order
            .map((id) => modules.find((mod) => mod.id === id))
            .filter((mod) => !!mod);
    });
    /** Binding name of each module id. It follows the saved order */
    public readonly binding_of = computed(() => {
        const bindings = this.bindings();
        return Object.fromEntries(
            this.modules().map((mod, index) => [mod.id, bindings[index]]),
        );
    });

    public readonly colors = computed(() => {
        const colors: Record<number, string> = {};
        const list = this.shown_modules();
        for (const i in list) {
            if (list[i].has_runtime_error) {
                colors[i] = 'var(--error-light)';
            }
        }
        return colors;
    });
    /** Actions available for the context menu */
    public menu_options: AppLink[] = [
        {
            id: 'power',
            name: 'MODULES.TOGGLE_POWER',
            icon: { type: 'icon', content: 'power' },
        },
        {
            id: 'state',
            name: 'MODULES.VIEW_STATE',
            icon: { type: 'icon', content: 'visibility' },
        },
        {
            id: 'edit',
            name: 'MODULES.EDIT',
            icon: { type: 'icon', content: 'edit' },
        },
        {
            id: 'load',
            name: 'MODULES.LOAD',
            icon: { type: 'icon', content: 'cloud_download' },
        },
        {
            id: 'view-error',
            name: 'MODULES.VIEW_ERRORS',
            enable_on: 'has_runtime_error',
            icon: { type: 'icon', content: 'error' },
        } as AppLink,
        {
            id: 'add-to-system',
            name: 'MODULES.ADD_TO_SYSTEM',
            icon: { type: 'icon', content: 'playlist_add' },
        },
        {
            id: 'remove',
            name: 'MODULES.REMOVE',
            icon: {
                type: 'icon',
                class: 'material-symbols-rounded text-error',
                content: 'delete',
            },
        },
    ];

    public offline_options: AppLink[] = [
        {
            id: 'power',
            name: 'MODULES.TOGGLE_POWER',
            icon: { type: 'icon', content: 'power' },
        },
        {
            id: 'edit',
            name: 'MODULES.EDIT',
            icon: { type: 'icon', content: 'edit' },
        },
        {
            id: 'load',
            name: 'MODULES.LOAD',
            icon: { type: 'icon', content: 'cloud_download' },
        },
        {
            id: 'add-to-system',
            name: 'MODULES.ADD_TO_SYSTEM',
            icon: { type: 'icon', content: 'playlist_add' },
        },
        {
            id: 'remove',
            name: 'MODULES.REMOVE',
            icon: {
                type: 'icon',
                class: 'material-symbols-rounded text-error',
                content: 'delete',
            },
        },
    ];
    /** Query method for modules */
    public readonly query_fn = (_: string, signal?: AbortSignal) =>
        modules_v7
            .query({ q: _, no_logic: true }, { signal })
            .then(orThrowPage)
            .then((resp) =>
                resp.data.map((mod) => ({ ...mod, extra: mod.driver?.name })),
            );
    /** Function for excluding modules already within this system */
    public readonly exclude_fn = (item: Module, __: string) =>
        !!this.item.modules?.includes(item.id) ||
        item.role === PlaceDriverRole.Logic;

    public readonly newModule = () => this._service.newModule();
    public readonly removeModule = (d) => this._service.removeModule(d);
    public readonly editModule = (d) => this._service.editModule(d);
    public readonly joinModule = (id) => this._service.joinModule(id);
    public readonly toggleDebug = (d) => this._service.toggleModuleDebug(d);
    public readonly power = (d) => this._service.toggleModulePower(d);
    public readonly addToSystem = (d) => this._service.addModuleToSystem(d);
    public readonly sortByType = () => this._service.sortModulesByType();

    public driver_type(role: PlaceDriverRole): string {
        if (!role && role != 0) return '';
        switch (role) {
            case PlaceDriverRole.Device:
                return i18n('DRIVERS.DEVICE');
            case PlaceDriverRole.SSH:
                return i18n('DRIVERS.SSH');
            case PlaceDriverRole.Service:
                return i18n('DRIVERS.SERVICE');
            case PlaceDriverRole.Websocket:
                return i18n('DRIVERS.WEBSOCKET');
            case PlaceDriverRole.Logic:
                return i18n('DRIVERS.LOGIC');
        }
        return `${i18n('DRIVERS.UNKNOWN')} (${role})`;
    }

    constructor() {
        // Tab is reused across systems. Drop the pending module on change.
        effect(() => {
            this._item_id();
            untracked(() => this.new_module.set(''));
        });
    }

    public get item() {
        return this._service.active_item;
    }

    /**
     * Handle context menu event
     * @param event Event posted by the context menu
     * @param device Module associated with the context menu event
     */
    public handleContextEvent(event: AppLink, device: Module) {
        if (event) {
            switch (event.id) {
                case 'power':
                    this.power(device);
                    break;
                case 'state':
                    this.viewState(device);
                    break;
                case 'remove':
                    this.removeModule(device);
                    break;
                case 'load':
                    this.loadModule(device);
                    break;
                case 'edit':
                    this.editModule(device);
                    break;
                case 'add-to-system':
                    this.addToSystem(device);
                    break;
                case 'view-error':
                    this.viewRuntimeError(device);
                    break;
            }
        }
    }

    /**
     * Update the state of the module
     * @param device Module to reload
     */
    public async reload(device: Module) {
        const item = await modules_v7.show({ id: device.id }).then(orThrow);
        for (const k in item) {
            if (k in item) device[k] = item[k];
        }
    }

    public async viewState(device: Module) {
        const modules = this._service.getModules();
        this._dialog.open<
            unknown,
            ModuleStateModalData,
            ViewModuleStateModalComponent
        >(ViewModuleStateModalComponent, {
            data: { system: this.item, module: device, devices: modules },
        });
    }

    public async setActive(idx: number) {
        const modules = this.shown_modules();
        if (modules.length <= idx) this.active_item.set(null);
        else this.active_item.set(modules[idx]);
    }

    public async loadModule(device: Module) {
        await modules_v7
            .load({ id: device.id })
            .then(orThrow)
            .then(
                () =>
                    notifySuccess(
                        `Successfully loaded module "${device.name || device.id}"`,
                    ),
                (err) =>
                    notifyError(
                        `Error loading module. Error: ${describeError(err)}`,
                    ),
            );
    }

    /** Move a module in the draft order. `saveOrder` saves the draft */
    public drop([previous, current]: [number, number]) {
        if (previous === current) return;
        const ids = this.shown_modules().map((mod) => mod.id);
        moveItemInArray(ids, previous, current);
        this.module_order.set(ids);
    }

    /** Save the draft module order. Keep the draft if it is not saved */
    public async saveOrder() {
        const order = this.module_order();
        if (!order) return;
        if (await this._service.reorderModules(order)) {
            this.module_order.set(null);
        }
    }

    public addModule() {
        if (!this.new_module()) return;
        this.joinModule(this.new_module());
        this.new_module.set('');
    }

    public viewRuntimeError(device: Module) {
        this._dialog.open<unknown, unknown, ModuleRuntimeErrorsModalComponent>(
            ModuleRuntimeErrorsModalComponent,
            { data: device.id },
        );
    }
}
