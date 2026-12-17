import { Component, forwardRef, input, model, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { TooltipDirective } from './controls/tooltip.directive';
import { IconComponent } from './icon.component';

@Component({
    selector: 'settings-toggle',
    template: `
        <label
            class="flex min-h-(--control-height) flex-1 text-(length:--control-text) cursor-pointer items-center gap-2 rounded-md px-1"
            [class.opacity-50]="disabled()"
        >
            <input
                #checkbox
                type="checkbox"
                [checked]="!!value()"
                [attr.aria-description]="info() || null"
                [disabled]="disabled()"
                (change)="setValue(checkbox.checked)"
            />
            <span class="wrap-anywhere">{{ label() }}<ng-content /></span>
            @if (info()) {
                <icon [appTooltip]="info()">info</icon>
            }
        </label>
    `,
    styles: [
        `
            :host {
                display: flex;
            }
        `,
    ],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => SettingsToggleComponent),
            multi: true,
        },
    ],
    imports: [TooltipDirective, IconComponent],
})
export class SettingsToggleComponent implements ControlValueAccessor {
    public readonly label = input<string>(undefined);
    public readonly info = input<string>(undefined);
    public readonly disabled = model(false);

    public readonly value = signal<boolean | null>(null);

    /** Form control on change handler */
    private _onChange: (_: boolean) => void;
    /** Form control on touch handler */
    private _onTouch: (_: boolean) => void;

    public readonly registerOnChange = (fn) => (this._onChange = fn);
    public readonly registerOnTouched = (fn) => (this._onTouch = fn);

    /**
     * Update the form field value
     * @param new_value New value to set on the form field
     */
    public setValue(new_value: boolean): void {
        if (this.disabled()) return;
        this.value.set(new_value);
        /* istanbul ignore else */
        if (this._onChange) this._onChange(new_value);
        this._onTouch?.(new_value);
    }

    /* istanbul ignore next */
    /**
     * Update local value when form control value is changed
     * @param value The new value for the component
     */
    public writeValue(value: boolean) {
        this.value.set(value);
    }

    public setDisabledState(disabled: boolean) {
        this.disabled.set(disabled);
    }
}
