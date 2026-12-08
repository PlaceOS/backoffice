import { Component, computed, input } from '@angular/core';
import { formatDateTime } from '../common/dates';
import { TooltipDirective } from './controls/tooltip.directive';
import { DateFromPipe } from './pipes/date-from.pipe';

/**
 * Relative time, such as "3 days ago". The tooltip, which screen readers
 * also read, gives the date and time
 */
@Component({
    selector: 'app-relative-time',
    template: `
        <time
            class="select-text"
            [attr.datetime]="iso()"
            [appTooltip]="absolute()"
        >
            {{ time() | dateFrom }}
        </time>
    `,
    imports: [TooltipDirective, DateFromPipe],
})
export class RelativeTimeComponent {
    /** Time in milliseconds */
    public readonly time = input.required<number>();

    public readonly iso = computed(() => new Date(this.time()).toISOString());
    public readonly absolute = computed(() => formatDateTime(this.time()));
}
