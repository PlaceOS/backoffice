/**
 * Date and time in the language of the app, e.g. "8 Dec 2026, 1:05 pm".
 * The browser language is the fallback for a language that Intl rejects
 */
export function formatDateTime(time: number | string | Date) {
    const options: Intl.DateTimeFormatOptions = {
        dateStyle: 'medium',
        timeStyle: 'short',
    };
    const date = new Date(time);
    try {
        const lang = document.documentElement.lang || undefined;
        return new Intl.DateTimeFormat(lang, options).format(date);
    } catch {
        return new Intl.DateTimeFormat(undefined, options).format(date);
    }
}
