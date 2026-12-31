import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DialogCloseDirective } from '../ui/controls/dialog';
import { DialogTitleDirective } from '../ui/dialog-title.directive';
import { IconComponent } from '../ui/icon.component';
import { SettingsToggleComponent } from '../ui/settings-toggle.component';
import { TranslatePipe } from '../ui/translate.pipe';
import {
    GROUP_PERMISSION_FLAGS,
    hasGroupPermission,
    setGroupPermission,
} from './group-permissions';

export interface GroupPermissionsModalData {
    title: string;
    permissions: number;
    deny?: boolean;
    show_deny?: boolean;
}

export interface GroupPermissionsModalResult {
    permissions: number;
    deny?: boolean;
}

/** Result of the permissions modal when the user saves */
export interface GroupPermissionsResult {
    permissions: number;
    deny: boolean;
}

@Component({
    selector: 'group-permissions-modal',
    host: { class: 'flex max-h-[calc(100dvh-2rem)] flex-col' },
    template: `
        <header
            class="bg-surface border-divider flex shrink-0 items-center justify-between gap-2 border-b px-4 py-3"
        >
            <h2 appDialogTitle>
                {{ title | translate }}
            </h2>
        </header>
        <main
            class="flex min-h-0 w-lg max-w-[85vw] flex-col gap-4 overflow-auto p-4"
        >
            <section class="grid gap-2 sm:grid-cols-2 sm:gap-x-4">
                @for (permission of permission_flags; track permission.key) {
                    <settings-toggle
                        [ngModel]="
                            hasPermission(permissions(), permission.value)
                        "
                        (ngModelChange)="
                            setPermission(permission.value, $event)
                        "
                    >
                        {{ permission.label | translate }}
                    </settings-toggle>
                }
            </section>
            @if (show_deny) {
                <hr class="border-base-200" />
                <settings-toggle [(ngModel)]="deny">
                    {{ 'GROUPS.FIELD_DENY' | translate }}
                </settings-toggle>
            }
        </main>
        <footer
            class="bg-surface border-divider flex shrink-0 flex-wrap items-center justify-end gap-3 border-t p-4"
        >
            <button btn ripple class="inverse flex-1" appDialogClose>
                {{ 'COMMON.CANCEL' | translate }}
            </button>
            <button btn ripple class="flex-1" (click)="save()">
                <icon class="mr-2">save</icon>
                {{ 'COMMON.SAVE' | translate }}
            </button>
        </footer>
    `,
    imports: [
        DialogCloseDirective,
        DialogTitleDirective,
        FormsModule,
        IconComponent,
        SettingsToggleComponent,
        TranslatePipe,
    ],
})
export class GroupPermissionsModalComponent {
    private _dialog_ref =
        inject<
            DialogRef<
                GroupPermissionsModalResult,
                GroupPermissionsModalComponent
            >
        >(DialogRef);
    private _data = inject<GroupPermissionsModalData>(DIALOG_DATA);

    public readonly title = this._data.title;
    public readonly show_deny = this._data.show_deny;
    public readonly permissions = signal(+this._data.permissions || 0);
    public readonly permission_flags = GROUP_PERMISSION_FLAGS;
    public readonly hasPermission = hasGroupPermission;
    public deny = !!this._data.deny;

    public setPermission(permission: number, enabled: boolean) {
        this.permissions.set(
            setGroupPermission(this.permissions(), permission, enabled),
        );
    }

    public save() {
        const result: GroupPermissionsResult = {
            permissions: this.permissions(),
            deny: this.deny,
        };
        this._dialog_ref.close(result);
    }
}
