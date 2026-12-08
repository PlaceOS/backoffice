import { Pipe, PipeTransform } from '@angular/core';
import { formatDateTime } from '../../common/dates';

/** Date and time in the language of the app. See `formatDateTime` */
@Pipe({ name: 'dateTime' })
export class DateTimePipe implements PipeTransform {
    public transform(time: number | string | Date): string {
        return time ? formatDateTime(time) : '';
    }
}
