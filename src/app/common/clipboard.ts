import { i18n } from './locale.service';
import { notifyError, notifySuccess } from './notifications';

/**
 * Copy `text` to the clipboard and show `message` in a toast. Shows an error
 * toast when the copy fails, e.g. when the browser denies clipboard access.
 * Resolves with whether the copy worked.
 */
export async function copyText(text: string, message: string) {
    try {
        await navigator.clipboard.writeText(text);
        notifySuccess(message);
        return true;
    } catch {
        notifyError(i18n('COMMON.COPY_ERROR'));
        return false;
    }
}
