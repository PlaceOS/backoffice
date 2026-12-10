/**
 * PlaceOS releases before 2.2609 give lists from Elasticsearch. A write shows
 * in a list about 1 s after the write, so a list that loads right after a save
 * can miss the change. Later releases show it on the first load.
 */

/** Time between the loads of a list that does not show a change yet */
const RELOAD_DELAY_MS = 500;
/** Maximum loads of a list. With the delay, about 3.5 s */
const MAX_LOADS = 8;

/** A save or a removal that a list must show */
export interface ListChange {
    /** An OAuth application has a number ID */
    id: string | number;
    /** The `updated_at` of the saved item. A list with an older copy does not show the save */
    updated_at?: number | null;
    removed?: boolean;
}

/** True when `list` shows `change`, or when there is no change */
export function listShows(
    list: readonly {
        id?: string | number | null;
        updated_at?: number | null;
    }[],
    change: ListChange | null,
): boolean {
    if (!change) return true;
    const item = list.find(({ id }) => id === change.id);
    if (change.removed) return !item;
    return (
        !!item &&
        (change.updated_at == null || item.updated_at === change.updated_at)
    );
}

/**
 * Loads a list until `shows` is true for it, at most `MAX_LOADS` times.
 * Gives the last load when the list never shows the change.
 */
export async function loadUntilShown<T>(
    load: () => Promise<T>,
    shows: (value: T) => boolean,
): Promise<T> {
    let value = await load();
    for (let count = 1; count < MAX_LOADS && !shows(value); count++) {
        await new Promise((resolve) => setTimeout(resolve, RELOAD_DELAY_MS));
        value = await load();
    }
    return value;
}
