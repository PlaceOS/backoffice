import {
    Component,
    computed,
    effect,
    ElementRef,
    forwardRef,
    input,
    model,
    OnChanges,
    resource,
    signal,
    SimpleChanges,
    viewChild,
} from '@angular/core';
import {
    ControlValueAccessor,
    FormsModule,
    NG_VALUE_ACCESSOR,
} from '@angular/forms';
import { type Module, modules, type System } from '@placeos/ts-client';
import { orThrowPage } from '@placeos/ts-client/compat';
import { calculateModuleIndex } from '../../../common/api';
import { AsyncHandler } from '../../../common/async-handler.class';
import { FormFieldComponent } from '../../controls/form-field.component';
import { OptionComponent } from '../../controls/option.component';
import { SelectComponent } from '../../controls/select.component';
import { SpinnerComponent } from '../../controls/spinner.component';
import { TranslatePipe } from '../../translate.pipe';

export interface ModuleLike {
    id: string;
    name: string;
    module: string;
    index: number;
}

@Component({
    selector: `select-system-module`,
    template: `
        @if (!loading()) {
            <app-form-field class="h-14 w-full">
                <app-select
                    [placeholder]="'COMMON.EXECUTE_MODULE_SELECT' | translate"
                    [disabled]="disabled()"
                    [(ngModel)]="module"
                    (ngModelChange)="setValue($event)"
                    (openedChange)="setOpen($event)"
                >
                    <div select-search>
                        <input
                            #module_search
                            name="module-search"
                            [ngModel]="module_filter()"
                            (ngModelChange)="module_filter.set($event)"
                            (mousedown)="$event.stopPropagation()"
                            (click)="$event.stopPropagation()"
                            [placeholder]="
                                'COMMON.SEARCH_FOR'
                                    | translate: { name: 'modules' }
                            "
                        />
                    </div>
                    <p select-empty>
                        {{
                            'COMMON.SEARCH_EMPTY'
                                | translate: { name: 'modules' }
                        }}
                    </p>
                    @for (mod of filtered_modules(); track mod) {
                        <app-option [disabled]="!mod.running" [value]="mod">
                            {{ mod.module }} {{ mod.index }}
                        </app-option>
                    }
                </app-select>
            </app-form-field>
        } @else {
            <div class="flex items-center justify-center space-x-2 p-4">
                <app-spinner diameter="32" />
                <p>{{ 'COMMON.EXECUTE_MODULE_LOADING' | translate }}</p>
            </div>
        }
    `,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => SelectModuleComponent),
            multi: true,
        },
    ],
    imports: [
        SpinnerComponent,
        OptionComponent,
        SelectComponent,
        FormFieldComponent,
        TranslatePipe,
        FormsModule,
    ],
})
export class SelectModuleComponent
    extends AsyncHandler
    implements OnChanges, ControlValueAccessor
{
    /** ID of the system to select the module from */
    public readonly system = input<System>(undefined);
    /**
     * Modules of the system, when the host already loaded them. Then this
     * field does not load them again. It shows changes to this list
     */
    public readonly system_modules = input<readonly Module[] | undefined>(
        undefined,
    );

    private _system = signal('');
    private _change = signal(0);

    public readonly module = signal<ModuleLike | undefined>(undefined);
    public readonly module_filter = signal('');
    public readonly disabled = model(false);

    public readonly loading = signal(false);

    /** Modules of the system, when the host did not give them */
    private readonly _loaded_modules = resource({
        params: () =>
            this.system_modules()
                ? undefined
                : { id: this._system(), change: this._change() },
        loader: async ({ params, abortSignal }) => {
            if (!params.id) return [] as Module[];
            this.loading.set(true);
            try {
                return await modules
                    .query(
                        {
                            control_system_id: params.id,
                            limit: 500,
                        },
                        { signal: abortSignal },
                    )
                    .then(orThrowPage)
                    .then(({ data }) => [...data])
                    .catch((): Module[] => []);
            } finally {
                // The newer load owns `loading` once this one is aborted
                if (!abortSignal.aborted) this.loading.set(false);
            }
        },
    });

    public readonly modules = computed(() => {
        const mod_list = [
            ...(this.system_modules() ?? this._loaded_modules.value() ?? []),
        ];
        // The system can come from a list load, without `modules`
        const order = this.system()?.modules ?? [];
        mod_list.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
        return mod_list.map((mod) => ({
            id: mod.id,
            name: mod.name,
            running: mod.running,
            module: mod.custom_name || mod.name,
            index: calculateModuleIndex(mod_list, mod),
        }));
    });
    public readonly filtered_modules = computed(() => {
        const search = this.module_filter().trim().toLowerCase();
        if (!search) return this.modules();
        return this.modules().filter((mod) =>
            `${mod.module} ${mod.name} ${mod.index}`
                .toLowerCase()
                .includes(search),
        );
    });

    private readonly _search_el =
        viewChild<ElementRef<HTMLInputElement>>('module_search');

    /** Form control on change handler */
    private _onChange: (_: ModuleLike) => void;
    /** Form control on touch handler */
    private _onTouch: (_: ModuleLike) => void;

    constructor() {
        super();
        effect(() => {
            const list = this.modules();
            const selected = this.module();
            const active = list.find(
                (_) =>
                    _.module === selected?.module &&
                    _.index === selected?.index,
            );
            if (active) this.setValue(active);
        });
    }

    public ngOnChanges(changes: SimpleChanges) {
        if (changes.system) {
            const system = this.system();
            this._system.set(system?.id || '');
            this._change.set(system?.updated_at || 0);
        }
    }

    /**
     * Update the form field value
     * @param new_value New value to set on the form field
     */
    public setValue(new_value: ModuleLike): void {
        if (this.disabled()) return;
        this.module.set(new_value);
        if (this._onChange && !this.loading()) {
            this._onChange(new_value);
        }
        this._onTouch?.(new_value);
    }

    /** Handle dropdown opening to reset and focus module search. */
    public setOpen(open: boolean): void {
        if (!open) {
            this._onTouch?.(this.module());
            return;
        }
        if (this.disabled()) return;
        this.module_filter.set('');
        this.timeout('focus_search', () =>
            this._search_el()?.nativeElement.focus(),
        );
    }

    /**
     * Update local value when form control value is changed
     * @param value The new value for the component
     */
    public writeValue(value: ModuleLike) {
        // A cleared form gives `null`. Show the cleared value too.
        this.module.set(value || undefined);
    }

    /**
     * Registers a callback function that is called when the control's value changes in the UI.
     * @param fn The callback function to register
     */
    public registerOnChange = (fn) => (this._onChange = fn);

    /**
     * Registers a callback function is called by the forms API on initialization to update the form model on blur.
     * @param fn The callback function to register
     */
    public registerOnTouched = (fn) => (this._onTouch = fn);

    public setDisabledState(disabled: boolean) {
        this.disabled.set(disabled);
    }
}
