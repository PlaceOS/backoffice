import { afterEach, expect, it } from 'vitest';
import { DisplayDensityService } from '../../app/common/display-density.service';

afterEach(() => {
    localStorage.removeItem('BACKOFFICE.density.first');
    localStorage.removeItem('BACKOFFICE.density.second');
    delete document.body.dataset.density;
});

it('keeps density separate for users who share a browser', () => {
    const display = new DisplayDensityService();
    display.restore('first');
    display.select('touch');

    localStorage.setItem('BACKOFFICE.density.second', 'invalid');
    display.restore('second');
    expect(document.body.dataset.density).toBe('standard');
    expect(display.row_height()).toBe(56);
    display.select('compact');

    display.restore('first');
    expect(document.body.dataset.density).toBe('touch');
    expect(display.row_height()).toBe(64);
});
