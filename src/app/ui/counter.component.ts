import {
    Component,
    forwardRef,
    HostListener,
    input,
    signal,
} from '@angular/core';
import {
    ControlValueAccessor,
    FormsModule,
    NG_VALUE_ACCESSOR,
} from '@angular/forms';
import { IconComponent } from './icon.component';
import { TranslatePipe } from './translate.pipe';

@Component({
    selector: 'a-counter',
    template: `
        <!-- Looks like a form field, with the steppers inside it -->
        <div counter class="field-box gap-1 px-1 text-sm">
            <button
                decrease
                icon
                ripple
                type="button"
                class="text-secondary z-10"
                [disabled]="disabled() || !value() || value() === min()"
                (click)="remove()"
                [attr.aria-label]="'COMMON.DECREASE' | translate"
            >
                <icon>remove</icon>
            </button>
            <div
                value
                class="relative z-0 flex min-w-16 flex-1 items-center justify-center self-stretch"
            >
                @if (!focused) {
                    <span>
                        {{
                            (render_fn() ? render_fn()(value()) : value()) ||
                                '0'
                        }}
                    </span>
                }
                <input
                    type="text"
                    [id]="inputId()"
                    class="absolute inset-0 bg-transparent text-center opacity-0 outline-none focus:opacity-100"
                    [disabled]="disabled()"
                    [(ngModel)]="value"
                    (focus)="focused = true"
                    (blur)="setValue(+value()); focused = false"
                    limitInput
                />
            </div>
            <button
                increase
                icon
                ripple
                type="button"
                class="text-secondary z-10"
                [disabled]="disabled() || value() === max()"
                (click)="add()"
                [attr.aria-label]="'COMMON.INCREASE' | translate"
            >
                <icon>add</icon>
            </button>
        </div>
    `,
    styles: [
        `
            /* Include the field border in each stepper's full-height hit area. */
            button[icon] {
                margin-block: -1px;
            }
        `,
    ],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            /* istanbul ignore next */
            useExisting: forwardRef(() => CounterComponent),
            multi: true,
        },
    ],
    imports: [TranslatePipe, IconComponent, FormsModule],
})
export class CounterComponent implements ControlValueAccessor {
    /** Size of a single step */
    public readonly step = input(1);
    /** Maximum amount for the counter */
    public readonly max = input(999);
    /** Minimum amount for the counter */
    public readonly min = input(0);
    /** `id` of the text input, for a `label[for]` */
    public readonly inputId = input<string | null>(null);
    /** Custom function for rendering the counter value */
    public readonly render_fn = input<(v: number) => string>(undefined);
    public readonly disabled = signal(false);
    /** Current value of the counter */
    public readonly value = signal<number | null>(null);
    /** Whether shift key is being held by the user */
    public shift_key: boolean;
    /** Whether control key is being held by the user */
    public ctrl_key: boolean;
    public focused = false;
    /** Last valid value. Restored when the user enters a non-numeric value */
    private _last_value: number | null = null;

    /** Form control on change handler */
    private _onChange: (_: number) => void;
    /** Form control on touch handler */
    private _onTouch: (_: number) => void;

    @HostListener('window:keydown', ['$event'])
    public onKeyDown(event: KeyboardEvent) {
        this.shift_key = event.shiftKey;
        this.ctrl_key = event.ctrlKey;
    }

    @HostListener('window:keyup', ['$event'])
    public onKeyUp(event: KeyboardEvent) {
        this.shift_key = event.shiftKey;
        this.ctrl_key = event.ctrlKey;
    }

    /**
     * Add the `step` to the current value
     */
    public add() {
        if (this.disabled()) return;
        if (!this.value()) {
            this.value.set(this.min() || 0);
        }
        const step = this.ctrl_key
            ? 100 * this.step()
            : this.shift_key
              ? 10 * this.step()
              : this.step() || 1;
        this.value.set(this.value() + step);
        if (this.value() > this.max()) {
            this.value.set(this.max() || 10);
        }
        this.setValue(this.value());
    }

    /** Remove the `step` from the current value */
    public remove() {
        if (this.disabled()) return;
        if (!this.value()) {
            this.value.set(this.min() || 0);
        }
        const step = this.ctrl_key
            ? 100 * this.step()
            : this.shift_key
              ? 10 * this.step()
              : this.step() || 1;
        this.value.set(this.value() - step);
        if (this.value() < this.min()) {
            this.value.set(this.min() || 0);
        }
        this.setValue(this.value());
    }

    /**
     * Update the form field value
     * @param new_value New value to set on the form field
     */
    public setValue(new_value: number): void {
        if (this.disabled()) return;
        if (!Number.isFinite(new_value)) {
            new_value = this._last_value ?? this.min();
        }
        if (new_value < this.min()) new_value = this.min();
        if (new_value > this.max()) new_value = this.max();
        if ((new_value / this.step()) % 1 !== 0) {
            new_value =
                Math.round(new_value * (1 / this.step())) / (1 / this.step());
        }
        this.value.set(new_value);
        this._last_value = new_value;
        /* istanbul ignore else */
        if (this._onChange) {
            this._onChange(new_value);
        }
        this._onTouch?.(new_value);
    }

    /**
     * Update local value when form control value is changed
     * @param value The new value for the component
     */
    public writeValue(value: number) {
        this.value.set(value);
        this._last_value = value;
    }

    /* istanbul ignore next */
    /**
     * Registers a callback function that is called when the control's value changes in the UI.
     * @param fn The callback function to register
     */
    public registerOnChange(fn: (_: number) => void): void {
        this._onChange = fn;
    }

    /* istanbul ignore next */
    /**
     * Registers a callback function is called by the forms API on initialization to update the form model on blur.
     * @param fn The callback function to register
     */
    public registerOnTouched(fn: (_: number) => void): void {
        this._onTouch = fn;
    }

    public setDisabledState(disabled: boolean): void {
        this.disabled.set(disabled);
    }
}
