import {
    Component,
    DestroyRef,
    inject,
    output,
    signal,
    WritableSignal,
} from '@angular/core';

import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { FormsModule } from '@angular/forms';
import { describeError } from '../common/errors';
import { notifyError } from '../common/notifications';
import { DialogEvent, HashMap } from '../common/types';
import { DialogCloseDirective } from '../ui/controls/dialog';
import { FormFieldComponent } from '../ui/controls/form-field.component';
import { SpinnerComponent } from '../ui/controls/spinner.component';
import { DialogTitleDirective } from '../ui/dialog-title.directive';
import { IconComponent } from '../ui/icon.component';

export interface DuplicateModalData {
    item: HashMap;
    save: <T>(_: T) => Promise<T>;
}

@Component({
    selector: 'app-duplicate-modal',
    template: `
        <header>
            <h3 appDialogTitle class="px-6 pt-6 pb-4 text-xl font-medium">
                Duplicate Item
            </h3>
        </header>
        <div class="max-h-[65vh] overflow-auto px-6">
            @if (!loading()) {
                <div class="flex flex-col gap-2 py-4">
                    <label for="duplicate-count">
                        Number of copies <span aria-hidden="true">*</span>
                    </label>
                    <app-form-field>
                        <input
                            id="duplicate-count"
                            name="times"
                            type="number"
                            min="1"
                            [max]="MAX_TIMES"
                            step="1"
                            pattern="[0-9]+"
                            [(ngModel)]="times"
                            required
                        />
                        <div hint>
                            Whole numbers only, from 1 to {{ MAX_TIMES }}.
                        </div>
                        <div error>
                            Enter a whole number from 1 to {{ MAX_TIMES }}.
                        </div>
                    </app-form-field>
                </div>
            } @else {
                <div class="flex flex-col items-center px-2 py-4">
                    @if (!done()) {
                        <div class="mb-4 text-sm opacity-60">
                            Creating item duplicates...
                        </div>
                    }
                    @for (itm of temp(); track $index; let i = $index) {
                        <div
                            class="odd:bg-base-200 flex w-80 items-center rounded px-4 py-2"
                        >
                            <div class="flex-1 truncate">
                                {{ item.name }} ({{ i + 1 }})
                            </div>
                            @if (status()[i] === 'loading') {
                                <app-spinner diameter="24" />
                            } @else if (status()[i] === 'done') {
                                <icon class="text-success">done</icon>
                            } @else {
                                <icon class="text-error">close</icon>
                            }
                        </div>
                    }
                </div>
            }
        </div>
        @if (!loading()) {
            <div class="flex flex-wrap items-center justify-end gap-2 p-4">
                <button btn class="inverse flex-1" appDialogClose>
                    Cancel
                </button>
                <button
                    btn
                    name="accept"
                    class="flex-1"
                    [disabled]="!validTimes()"
                    (click)="duplicate()"
                >
                    Duplicate
                </button>
            </div>
        }
    `,
    imports: [
        DialogCloseDirective,
        DialogTitleDirective,
        SpinnerComponent,
        FormFieldComponent,
        IconComponent,
        FormsModule,
    ],
})
export class DuplicateModalComponent {
    private _data = inject<DuplicateModalData>(DIALOG_DATA);
    private _dialog_ref =
        inject<DialogRef<unknown, DuplicateModalComponent>>(DialogRef);
    /** Whether the user closed the dialog */
    private _closed = false;

    constructor() {
        // Closing the dialog destroys this component before `closed` emits
        inject(DestroyRef).onDestroy(() => (this._closed = true));
    }

    /** Emitter for user action on the modal */
    public readonly event = output<DialogEvent>();
    public readonly MAX_TIMES = 50;
    /** Number of times to duplicate the given item */
    public times = 1;
    /** Number of times to duplicate the given item */
    public readonly status = signal<HashMap<string>>({});
    /** Whether request is loading */
    public readonly loading = signal(false);
    /** Temporary array for generating UI elements */
    public readonly temp: WritableSignal<HashMap[]> = signal([]);
    /** Whether duplication has completed */
    public readonly done = signal(false);

    /** Item selected to be duplicated */
    public get item() {
        return this._data.item;
    }

    /**
     * Create the specified number of duplicate items
     */
    public validTimes() {
        const times = +this.times;
        return Number.isInteger(times) && times >= 1 && times <= this.MAX_TIMES;
    }

    public async duplicate() {
        if (this.loading()) return;
        if (!this.validTimes()) {
            return notifyError(
                `Number of duplicates must be a whole number from 1 to ${this.MAX_TIMES}`,
            );
        }
        this.times = +this.times;
        this.loading.set(true);
        const ItemConstructor = this.item.constructor as new (
            data: HashMap,
        ) => HashMap;
        const item = this._data.item;
        const list = [];
        this.temp.set(new Array(this.times).fill({}));
        for (let i = 0; i < this.times; i++) {
            // Stop creating duplicates if the user closes the dialog
            if (this._closed) break;
            const new_item = new ItemConstructor({
                ...item,
                id: '',
                name: `${item.name} (${i + 1})`,
            });
            this.setStatus(i, 'loading');
            const saved_item = await this._data.save(new_item).catch((err) => {
                this.setStatus(i, `Error: ${describeError(err)}`);
                notifyError(this.status()[i]);
            });
            list.push(saved_item);
            if (this.status()[i] === 'loading') {
                this.setStatus(i, 'done');
            }
        }
        // A closed dialog has no one to tell, and closing it again throws
        if (this._closed) return;
        const clean_list = list.filter((item) => !!item);
        this.event.emit({
            reason: 'done',
            metadata: clean_list,
        } as DialogEvent);
        this.done.set(true);
        setTimeout(() => this._dialog_ref.close(), 5000);
    }

    private setStatus(index: number, value: string): void {
        this.status.update((status) => ({ ...status, [index]: value }));
    }
}
