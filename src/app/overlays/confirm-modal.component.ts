import {
    Component,
    ElementRef,
    EventEmitter,
    OnInit,
    Output,
    afterRenderEffect,
    computed,
    effect,
    inject,
    signal,
    viewChild,
} from '@angular/core';

import { DIALOG_DATA, Dialog, DialogRef } from '@angular/cdk/dialog';
import { lastValueFrom } from 'rxjs';
import { copyText } from '../common/clipboard';
import { describeError, readError } from '../common/errors';
import { i18n } from '../common/locale.service';
import { notifyError, notifySuccess } from '../common/notifications';
import { waitForEvent } from '../common/signals';
import { ApplicationIcon, DialogEvent } from '../common/types';
import {
    DialogCloseDirective,
    fitDialogToViewport,
} from '../ui/controls/dialog';
import { SpinnerComponent } from '../ui/controls/spinner.component';
import { DialogTitleDirective } from '../ui/dialog-title.directive';
import { IconComponent } from '../ui/icon.component';
import { TranslatePipe } from '../ui/translate.pipe';

/** Breakdown of what enabling a `ConfirmModalOption` would do */
export interface ConfirmModalOptionDetails {
    /** Lines describing the scope the option was resolved over */
    scope?: string[];
    /** Lines describing what will additionally be removed */
    summary?: string[];
    /** Lines describing what will deliberately be left alone */
    warnings?: string[];
}

/** Opt-in toggle offered alongside the confirmation */
export interface ConfirmModalOption {
    /** Identifier the selection is reported under */
    id: string;
    /** Label displayed beside the checkbox */
    label: string;
    /** Explanatory text displayed under the checkbox */
    description?: string;
    /** Whether the option starts enabled. Defaults to `false` */
    enabled?: boolean;
    /**
     * Resolves a breakdown of the option's effect. Run the first time the
     * option is enabled so the cost is only paid when the user asks for it.
     * Confirmation is blocked until it settles.
     */
    details?: () => Promise<ConfirmModalOptionDetails>;
}

/** Options selected on confirmation, keyed by `ConfirmModalOption.id` */
export type ConfirmModalSelection = Record<string, boolean>;

/** A resource listed in the post-action receipt */
export interface ConfirmModalResultItem {
    /** Short type label, e.g. "System" */
    type: string;
    /** Resource id, so the removal can be traced afterwards */
    id: string;
    /** Resource name at the time it was removed */
    name: string;
}

/**
 * Replaces the modal body once the action has run, so the user gets a receipt
 * of what actually happened rather than a transient notification.
 */
export interface ConfirmModalResult {
    /** Heading above the list */
    title: string;
    /** Resources that were removed */
    items: ConfirmModalResultItem[];
    /** Resources that could not be removed */
    failed?: ConfirmModalResultItem[];
    /** Resources never attempted, because an earlier step failed */
    skipped?: ConfirmModalResultItem[];
    /** Explanatory line under the list */
    note?: string;
}

export interface ConfirmModalData {
    /** Title of the modal */
    title: string;
    /** Contents of the modal */
    content: string;
    /** Contents of the modal */
    extra?: [string, string];
    /** Opt-in toggles offered alongside the confirmation */
    options?: ConfirmModalOption[];
    /** Text on the confirmation button */
    confirm_text?: string;
    /** Whether confirming deletes or loses data. Styles the button as an error */
    destructive?: boolean;
    /** Text on the cancel button */
    cancel_text?: string;
    /** Icon to display on the modal */
    icon: ApplicationIcon;
}

/**
 * Renders a receipt as tab separated rows, for pasting into a ticket or
 * spreadsheet. Failed rows are marked so a partial run is not mistaken for a
 * complete one.
 */
export function receiptToTsv(result: ConfirmModalResult): string {
    const rows = [
        ...result.items.map((item) => [item.type, item.name, item.id]),
        ...(result.failed || []).map((item) => [
            item.type,
            item.name,
            item.id,
            'FAILED',
        ]),
        ...(result.skipped || []).map((item) => [
            item.type,
            item.name,
            item.id,
            'SKIPPED',
        ]),
    ];
    return rows.map((row) => row.join('\t')).join('\n');
}

export const CONFIRM_METADATA = {
    height: 'auto',
    width: 'min(440px, 92%)',
    ariaDescribedBy: 'confirmation-description',
    // WebKit can skip buttons when it looks for the first tabbable control.
    autoFocus: '[confirm-option] input, button[appDialogClose]',
};

export interface ConfirmResponse {
    /**
     * `'done'` when the user confirmed. `undefined` when the modal was
     * dismissed (Cancel, Escape or backdrop click).
     */
    reason?: 'done';
    metadata?: { options?: ConfirmModalSelection };
    loading: (_: string) => void;
    close: () => void;
}

/**
 * Opens a confirm modal and resolves when the user confirms or dismisses it.
 * Always resolves to an object, so callers must check
 * `details.reason !== 'done'` before they run the action.
 */
export async function openConfirmModal(
    data: ConfirmModalData,
    dialog: Dialog,
): Promise<ConfirmResponse> {
    const ref = dialog.open<undefined, ConfirmModalData, ConfirmModalComponent>(
        ConfirmModalComponent,
        {
            ...CONFIRM_METADATA,
            data,
        },
    );
    // Only a 'done' event passes the filter, and a dismissal closes empty
    const result = (await Promise.race([
        waitForEvent(
            ref.componentInstance.event,
            (_: DialogEvent) => _.reason === 'done',
        ),
        lastValueFrom(ref.closed),
    ])) as Pick<ConfirmResponse, 'reason' | 'metadata'> | undefined;
    return {
        ...result,
        loading: (s) => ref.componentInstance?.loading.set(s),
        close: () => ref.close(),
    };
}

/**
 * Ask the user to confirm, then run `action` while the modal shows `loading`.
 * The modal closes when the action ends. A failed action shows
 * `error(reason)`; a successful one shows `success`, if set.
 * @returns Whether the action ran and succeeded
 */
export async function confirmAndRun(
    dialog: Dialog,
    data: ConfirmModalData,
    options: {
        loading: string;
        action: () => Promise<unknown>;
        error: (reason: string) => string;
        success?: string;
    },
): Promise<boolean> {
    const details = await openConfirmModal(data, dialog);
    if (details.reason !== 'done') return false;
    details.loading(options.loading);
    try {
        await options.action();
    } catch (err) {
        notifyError(options.error(await readError(err)));
        return false;
    } finally {
        details.close();
    }
    if (options.success) notifySuccess(options.success);
    return true;
}

@Component({
    selector: 'confirm-modal',
    styles: `
        :host {
            --pad: clamp(16px, 5vw, 22px);
            display: block;
            container-type: inline-size;
            overflow-wrap: anywhere;
        }
        header {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: var(--pad) var(--pad) 0;
        }
        header icon {
            display: grid;
            place-items: center;
            flex: none;
            width: 36px;
            height: 36px;
            border-radius: 8px;
            font-size: 23px;
            background: var(--tint);
            color: var(--accent);
        }
        header icon.alert {
            background: var(--error-surface);
            color: var(--error);
        }
        main {
            padding: 12px var(--pad) 20px;
        }
        footer {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: flex-end;
            gap: 10px;
            padding: 16px var(--pad);
            border-top: 1px solid var(--divider);
        }
        @container (max-width: 368px) {
            footer button {
                flex: 1 1 100%;
            }
        }
    `,
    template: `
        @let receipt = result();
        @let alert = receipt ? !!receipt.failed?.length : destructive;
        <header>
            @if (alert) {
                <icon class="alert">warning</icon>
            } @else if (receipt) {
                <icon>done</icon>
            } @else if (icon.content || icon.src) {
                <icon [icon]="icon" />
            } @else {
                <icon>info</icon>
            }
            <h2 appDialogTitle>
                {{ receipt ? receipt.title : (title | translate) }}
            </h2>
        </header>
        @if (receipt) {
            <main result class="space-y-3">
                @if (receipt.items.length) {
                    <ul
                        result-items
                        role="list"
                        class="border-divider divide-divider max-h-[36dvh] divide-y overflow-auto border-y"
                    >
                        @for (item of receipt.items; track item.id) {
                            <li
                                class="flex flex-wrap items-center gap-x-2 gap-y-1 py-2"
                            >
                                <span
                                    class="bg-inset text-muted rounded px-2 py-1 text-xs"
                                >
                                    {{ item.type }}
                                </span>
                                <span class="flex-auto basis-28">
                                    {{ item.name }}
                                </span>
                                <button
                                    class="mono text-accent max-w-full text-left text-xs hover:underline focus-visible:-outline-offset-2"
                                    [attr.data-id]="item.id"
                                    (click)="copyId(item.id)"
                                >
                                    {{ item.id }}
                                </button>
                            </li>
                        }
                    </ul>
                }
                @if (receipt.failed?.length) {
                    <div
                        result-failed
                        class="bg-error-light text-error space-y-1 rounded-md p-3"
                    >
                        <p class="text-xs font-medium">
                            {{ 'CASCADE.RECEIPT_FAILED' | translate }}
                        </p>
                        @for (item of receipt.failed; track item.id) {
                            <p class="text-xs">
                                {{ item.type }} — {{ item.name }}
                                <span class="mono text-muted">
                                    {{ item.id }}
                                </span>
                            </p>
                        }
                    </div>
                }
                @if (receipt.skipped?.length) {
                    <div
                        result-skipped
                        class="bg-inset space-y-1 rounded-md p-3"
                    >
                        <p class="text-xs font-medium">
                            {{ 'CASCADE.RECEIPT_SKIPPED' | translate }}
                        </p>
                        @for (item of receipt.skipped; track item.id) {
                            <p class="text-xs">
                                {{ item.type }} — {{ item.name }}
                                <span class="mono text-muted">
                                    {{ item.id }}
                                </span>
                            </p>
                        }
                    </div>
                }
                <p id="confirmation-description" class="text-muted text-sm">
                    {{ receipt.note }}
                </p>
            </main>
            <footer>
                <button btn class="inverse" (click)="copyAll()">
                    {{ 'CASCADE.RECEIPT_COPY' | translate }}
                </button>
                <button #state_focus btn name="close" appDialogClose>
                    {{ 'COMMON.CLOSE' | translate }}
                </button>
            </footer>
        } @else if (!loading()) {
            <main class="space-y-4">
                <div id="confirmation-description" class="space-y-2">
                    <div content class="space-y-2" [innerHTML]="content"></div>
                    @if (extra[1]) {
                        <div
                            extra
                            [class]="'text-' + extra[0]"
                            [innerHTML]="extra[1]"
                        ></div>
                    }
                </div>
                @for (option of options; track option.id) {
                    <div
                        confirm-option
                        class="border-divider bg-canvas space-y-2 rounded-lg border p-3"
                        [attr.data-option]="option.id"
                    >
                        <label class="flex items-start gap-2 font-medium">
                            <input
                                #option_box
                                type="checkbox"
                                [name]="option.id"
                                [checked]="isSelected(option.id)"
                                (change)="
                                    toggleOption(option, option_box.checked)
                                "
                            />
                            {{ option.label }}
                        </label>
                        @if (option.description) {
                            <p class="text-muted text-sm">
                                {{ option.description }}
                            </p>
                        }
                        @if (isSelected(option.id)) {
                            <div
                                class="border-divider space-y-1 border-t pt-2 text-sm"
                                aria-live="polite"
                            >
                                @if (isLoadingDetails(option.id)) {
                                    <div
                                        details-loading
                                        class="text-muted flex items-center space-x-2"
                                    >
                                        <app-spinner diameter="16" />
                                        <span>
                                            {{
                                                'CASCADE.RESOLVING' | translate
                                            }}
                                        </span>
                                    </div>
                                } @else if (detailsError(option.id)) {
                                    <p class="text-error text-xs">
                                        {{ detailsError(option.id) }}
                                    </p>
                                } @else if (detailsFor(option.id); as detail) {
                                    @for (line of detail.scope; track line) {
                                        <p class="text-muted text-xs">
                                            {{ line }}
                                        </p>
                                    }
                                    @if (detail.summary?.length) {
                                        <ul
                                            details-summary
                                            class="list-disc pl-4"
                                        >
                                            @for (
                                                line of detail.summary;
                                                track line
                                            ) {
                                                <li>{{ line }}</li>
                                            }
                                        </ul>
                                    } @else {
                                        <p
                                            details-empty
                                            class="text-muted text-xs"
                                        >
                                            {{ 'CASCADE.NOTHING' | translate }}
                                        </p>
                                    }
                                    @for (line of detail.warnings; track line) {
                                        <p
                                            details-warning
                                            class="bg-warning-light text-warning mt-2 rounded-md p-2 text-sm"
                                        >
                                            {{ line }}
                                        </p>
                                    }
                                }
                            </div>
                        }
                    </div>
                }
            </main>
            <footer>
                <button btn class="inverse" appDialogClose>
                    {{ cancel_text | translate }}
                </button>
                <button
                    btn
                    name="accept"
                    [class.error]="destructive"
                    [disabled]="resolving() || blocked()"
                    (click)="onConfirm()"
                >
                    {{ confirm_text | translate }}
                </button>
            </footer>
        } @else {
            <main
                #state_focus
                loading
                role="status"
                tabindex="0"
                class="flex items-center gap-3 focus-visible:-outline-offset-4"
            >
                <app-spinner class="shrink-0" diameter="20" />
                <p id="confirmation-description">{{ loading() }}</p>
            </main>
        }
    `,
    imports: [
        DialogCloseDirective,
        SpinnerComponent,
        DialogTitleDirective,
        TranslatePipe,
        IconComponent,
    ],
})
export class ConfirmModalComponent implements OnInit {
    private _dialog_ref =
        inject<DialogRef<unknown, ConfirmModalComponent>>(DialogRef);
    private _data = inject<ConfirmModalData>(DIALOG_DATA);
    private readonly _state_focus =
        viewChild<ElementRef<HTMLElement>>('state_focus');

    /** Loading state */
    public readonly loading = signal('');
    /**
     * Receipt of what the action removed. While set the modal shows the list
     * instead of the confirmation, so the user can read (and copy) the ids
     * rather than watch a notification disappear.
     */
    public readonly result = signal<ConfirmModalResult | null>(null);
    /** Emitter for user action on the modal */
    @Output() public event = new EventEmitter<DialogEvent>();
    /** Title of the confirm modal */
    public readonly title: string = this._data.title || 'COMMON.CONFIRM';
    /** Body of the confirm modal */
    public readonly content: string = this._data.content || 'Are you sure?';
    /** Body of the confirm modal */
    public readonly extra: [string, string] = this._data.extra || ['', ''];
    /** Whether the confirm button deletes or loses data */
    public readonly destructive = !!this._data.destructive;
    /** Display text on the confirm button */
    public readonly confirm_text: string =
        this._data.confirm_text ||
        (this.destructive ? 'COMMON.DELETE' : 'COMMON.ACCEPT');
    /** Display text on the cancel button */
    public readonly cancel_text: string =
        this._data.cancel_text || 'COMMON.CANCEL';
    /** Display icon properties */
    public readonly icon: ApplicationIcon = this._data.icon || {
        class: 'material-symbols-rounded',
        content: 'done',
    };
    /** Opt-in toggles offered alongside the confirmation */
    public readonly options: ConfirmModalOption[] = this._data.options || [];

    /** Currently enabled options, keyed by option id */
    private readonly _selected = signal<ConfirmModalSelection>(
        Object.fromEntries(
            (this._data.options || []).map((option) => [
                option.id,
                !!option.enabled,
            ]),
        ),
    );
    /** Resolved breakdowns, keyed by option id */
    private readonly _details = signal<
        Record<string, ConfirmModalOptionDetails>
    >({});
    /** Options currently resolving their breakdown */
    private readonly _resolving = signal<Record<string, boolean>>({});
    /** Failures from resolving a breakdown, keyed by option id */
    private readonly _errors = signal<Record<string, string>>({});

    /**
     * Whether a *selected* option is still resolving its breakdown. Scoped to
     * the selection on purpose: unticking an option whose lookup is still in
     * flight must release the confirm button rather than hold it until a
     * request nobody is waiting on finally settles.
     */
    public readonly resolving = computed(() =>
        this.options.some(
            (option) =>
                this._selected()[option.id] && this._resolving()[option.id],
        ),
    );

    /**
     * Whether confirmation has to be withheld because a selected option has no
     * usable breakdown. An option that offers `details` is promising to say
     * what it will do; if that resolution failed there is nothing to act on,
     * and confirming would run whatever the caller does *without* the option —
     * which for a cascade delete means removing the parent and orphaning
     * everything the cascade was there to take with it.
     */
    public readonly blocked = computed(() =>
        this.options.some(
            (option) =>
                !!option.details &&
                this._selected()[option.id] &&
                !this._resolving()[option.id] &&
                !this._details()[option.id],
        ),
    );

    public readonly isSelected = (id: string) => !!this._selected()[id];
    public readonly isLoadingDetails = (id: string) => !!this._resolving()[id];
    public readonly detailsFor = (id: string) => this._details()[id];
    public readonly detailsError = (id: string) => this._errors()[id];

    /** Enable or disable an option, resolving its breakdown on first enable */
    public toggleOption(option: ConfirmModalOption, enabled: boolean) {
        this._selected.update((state) => ({ ...state, [option.id]: enabled }));
        if (!enabled) return;
        this._resolveDetails(option);
    }

    /** Resolves an option's breakdown, once */
    private _resolveDetails(option: ConfirmModalOption) {
        if (!option.details || this._details()[option.id]) return;
        // Already in flight. Without this, unticking and re-ticking starts a
        // second resolution, and whichever settles last wins — so a stale
        // rejection can overwrite a good breakdown, or vice versa.
        if (this._resolving()[option.id]) return;
        this._errors.update((state) => ({ ...state, [option.id]: '' }));
        this._resolving.update((state) => ({ ...state, [option.id]: true }));
        option
            .details()
            .then((details) =>
                this._details.update((state) => ({
                    ...state,
                    [option.id]: details,
                })),
            )
            .catch((error) =>
                this._errors.update((state) => ({
                    ...state,
                    [option.id]: describeError(error),
                })),
            )
            .finally(() =>
                this._resolving.update((state) => ({
                    ...state,
                    [option.id]: false,
                })),
            );
    }
    /** Prevent user from closing the modal */
    public readonly disableClose = () => (this._dialog_ref.disableClose = true);
    /** Allow the user to close the modal */
    public readonly enableClose = () => (this._dialog_ref.disableClose = false);

    constructor() {
        fitDialogToViewport();
        // The focused action disappears when progress or a receipt replaces it.
        afterRenderEffect(() => this._state_focus()?.nativeElement.focus());
        // Block Escape and backdrop dismissal while the action runs. The CDK
        // dialog nulls `componentInstance` on close, so a dismissal
        // mid-action makes the caller's later `loading.set()` throw. The
        // receipt stays dismissable.
        effect(() => {
            this._dialog_ref.disableClose = !!this.loading() && !this.result();
        });
    }

    public ngOnInit() {
        // An option that starts enabled has never been toggled, so nothing has
        // asked it for a breakdown. Without this it would count as selected
        // with no details and hold the confirm button disabled for good.
        for (const option of this.options) {
            if (this._selected()[option.id]) this._resolveDetails(option);
        }
    }

    /** Copy a single resource id to the clipboard */
    public copyId(id: string) {
        void copyText(id, i18n('COMMON.COPIED_ID'));
    }

    /** Copy the whole receipt as TSV, for pasting into a ticket */
    public copyAll() {
        const receipt = this.result();
        if (!receipt) return;
        const count =
            receipt.items.length +
            (receipt.failed || []).length +
            (receipt.skipped || []).length;
        void copyText(
            receiptToTsv(receipt),
            i18n('CASCADE.RECEIPT_COPIED', { count }, count),
        );
    }

    /** User confirmation of the content of the modal */
    public onConfirm() {
        if (this.resolving() || this.blocked()) return;
        // Only carry metadata when options were offered, so existing callers
        // keep seeing the exact event they always have.
        this.event.emit(
            this.options.length
                ? { reason: 'done', metadata: { options: this._selected() } }
                : { reason: 'done' },
        );
    }
}
