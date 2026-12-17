import { DatePipe, NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { TooltipDirective } from './controls/tooltip.directive';
import { DateFromPipe } from './pipes/date-from.pipe';
import { TranslatePipe } from './translate.pipe';

/** Append the available timestamps to the record's description list. */
@Component({
    selector: 'dl[item-timestamps]',
    template: `
        <ng-content />
        @if (created_at()) {
            <dt>
                {{ 'COMMON.CREATED_AT' | translate }}
            </dt>
            <ng-container
                *ngTemplateOutlet="value; context: { $implicit: created_at() }"
            />
        }
        @if (updated_at()) {
            <dt>
                {{ 'COMMON.UPDATED_AT' | translate }}
            </dt>
            <ng-container
                *ngTemplateOutlet="value; context: { $implicit: updated_at() }"
            />
        }
        <ng-template #value let-seconds>
            <dd>
                <span
                    class="select-text"
                    [appTooltip]="
                        (seconds * 1000 | date: 'mediumDate') +
                        ', ' +
                        (seconds * 1000 | date: 'shortTime')
                    "
                    appTooltipPosition="right"
                >
                    {{ seconds * 1000 | dateFrom }}
                </span>
            </dd>
        </ng-template>
    `,
    imports: [
        TooltipDirective,
        DatePipe,
        DateFromPipe,
        TranslatePipe,
        NgTemplateOutlet,
    ],
})
export class ItemTimestampsComponent {
    /** Unix time in seconds */
    public readonly created_at = input<number>(0);
    /** Unix time in seconds. Hidden when not set. */
    public readonly updated_at = input<number>(0);
}
