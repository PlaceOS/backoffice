import {
    humanReadableByteCount,
    initUploads,
    uploadFile as uploadNewFile,
} from '@placeos/cloud-uploads';

import { randomInt } from './general';
import { organisationParams, validCredential } from './placeos';
import { SubscriptionLike } from './signals';

/** Token last passed to the upload service */
let upload_token = '';

/**
 * Initialise the upload service with the current PlaceOS token.
 * Call before each upload. The upload library has no token setter, so it is
 * initialised again only when the token has changed since the last call.
 * Resolves `false` when there is no valid token, so the upload must not start.
 */
export async function syncUploadToken(): Promise<boolean> {
    const credential = await validCredential();
    const current_token = credential?.kind === 'bearer' ? credential.token : '';
    if (!current_token) return false;
    if (current_token === upload_token) return true;
    initUploads({
        auto_start: true,
        token: current_token,
        endpoint: '/api/engine/v2/uploads',
        worker_url: 'assets/md5_worker.js',
        // A getter, so each request has the organisation selected at that time
        query_params: organisationParams,
    });
    // Only after the upload service starts, so a failed start tries again
    upload_token = current_token;
    return true;
}

function uploadURL(id: string) {
    return `${location.origin}/api/engine/v2/uploads/${encodeURIComponent(
        id,
    )}/url`;
}

export interface UploadDetails {
    /** Unique ID for the upload */
    id: number;
    /** Name of the file uploaded */
    name: string;
    /** Progress of the file upload */
    progress: number;
    /** Link to the uploaded file */
    link: string;
    /** Formatted file size */
    formatted_size: string;
    /** Size of the file being uploaded */
    size: number;
    /** Error with upload request */
    error?: string;
    /** Upload object associated with the file */
    upload: Awaited<ReturnType<typeof uploadNewFile>>;
}

export type UploadPermissions = 'none' | 'support' | 'admin';

export interface UploadStream {
    subscribe(
        next: (details: UploadDetails) => void,
        error?: (details: UploadDetails) => void,
        complete?: () => void,
    ): SubscriptionLike;
}

/**
 * Upload the given file to the cloud
 * @param file File to upload
 */
export function uploadFile(
    file: File,
    is_public = true,
    permissions: UploadPermissions = 'none',
): UploadStream {
    return {
        subscribe(next, error, complete) {
            let cancelled = false;
            let state_subscription: SubscriptionLike | null = null;
            // Pass the File as is. The upload library reads it in chunks.
            const fail = (reason: string) =>
                error?.({
                    id: randomInt(9999_9999_9999),
                    name: file.name,
                    progress: 0,
                    link: '',
                    formatted_size: humanReadableByteCount(file.size),
                    size: file.size,
                    error: reason,
                    upload: null,
                });
            (async () => {
                // `null`: the upload service did not start
                const authorised = await syncUploadToken().catch(() => null);
                if (cancelled) return;
                if (authorised === null) return fail('Upload failed');
                if (!authorised) return fail('Not signed in');
                const upload = await uploadNewFile(file, {
                    permissions,
                    public: is_public,
                } as Record<string, unknown>).catch(() => null);
                if (cancelled) return;
                if (!upload) return fail('Upload failed');
                const upload_details: UploadDetails = {
                    id: randomInt(9999_9999_9999),
                    name: file.name,
                    progress: 0,
                    link: uploadURL(upload.id),
                    formatted_size: humanReadableByteCount(file.size),
                    size: file.size,
                    upload: upload,
                };
                state_subscription = upload.state.subscribe((state) => {
                    if (cancelled) return;
                    upload_details.progress = state.progress;
                    upload_details.link = uploadURL(upload.id);
                    next(upload_details);
                    // Keep listening after a failure: a retry resumes this
                    // upload, and its progress must still reach the list
                    if (state.status === 'FAILED') {
                        error?.({
                            ...upload_details,
                            error: 'Upload failed',
                        });
                    }
                    if (state.status === 'COMPLETED') {
                        complete?.();
                        state_subscription?.unsubscribe();
                    }
                });
                next(upload_details);
            })();
            return {
                unsubscribe: () => {
                    cancelled = true;
                    state_subscription?.unsubscribe();
                },
            };
        },
    };
}
