/// <reference path="../../../node_modules/monaco-editor/monaco.d.ts" />

import { version as MONACO_VERSION } from 'monaco-editor/package.json';

// A cached editor from an older release can request modules and workers
// that the installed Monaco package no longer ships.
const MONACO_QUERY = `v=${MONACO_VERSION}`;

interface MonacoRequire {
    (
        modules: string[],
        loaded: () => void,
        failed: (error: Error) => void,
    ): void;
    config(options: { paths: { vs: string }; urlArgs: string }): void;
    reset?(): void;
}

declare global {
    interface Window {
        require?: MonacoRequire;
        monaco?: typeof monaco;
    }
}

let loading: Promise<void> | undefined;

/**
 * Stop errors from editor workers that Monaco already stopped.
 * Monaco stops its worker when the last model closes, for example when the
 * user leaves a page with an editor. If the worker script is still loading,
 * the browser then reports a failed `importScripts` on the window. Monaco
 * removed its own listener first, so the error was unhandled. Errors from
 * workers that still run are not changed.
 */
export function ignoreStoppedWorkerErrors(
    environment: monaco.Environment | undefined,
) {
    const getWorker = environment?.getWorker;
    if (!getWorker) return;
    environment.getWorker = (worker_id, label) => {
        const worker = getWorker.call(environment, worker_id, label);
        void Promise.resolve(worker).then((created) => {
            let stopped = false;
            const terminate = created.terminate.bind(created);
            created.terminate = () => {
                stopped = true;
                terminate();
            };
            created.addEventListener('error', (event) => {
                if (stopped) event.preventDefault();
            });
        });
        return worker;
    };
}

/** The JavaScript and TypeScript features that use the TypeScript worker */
const SCRIPT_WORKER_FEATURES = {
    completionItems: false,
    hovers: false,
    documentSymbols: false,
    definitions: false,
    references: false,
    documentHighlights: false,
    rename: false,
    diagnostics: false,
    documentRangeFormattingEdits: false,
    signatureHelp: false,
    onTypeFormattingEdits: false,
    codeActions: false,
    inlayHints: false,
} satisfies monaco.languages.typescript.ModeConfiguration;

/**
 * Turn off the JavaScript and TypeScript features that need the TypeScript
 * worker. The build leaves the worker out (see `project.json`), because it is
 * large, so these features would only fail to load it. Highlighting does not
 * use the worker, so editors of scripts still highlight them.
 */
export function withoutScriptWorker(
    languages: Pick<typeof monaco.languages, 'typescript'> | undefined,
) {
    const typescript = languages?.typescript;
    typescript?.javascriptDefaults?.setModeConfiguration(
        SCRIPT_WORKER_FEATURES,
    );
    typescript?.typescriptDefaults?.setModeConfiguration(
        SCRIPT_WORKER_FEATURES,
    );
}

/** Share one editor download across fields and allow retry after a failed load. */
export function loadMonaco(): Promise<void> {
    if (loading) return loading;
    if (window.monaco?.editor) return Promise.resolve();
    return (loading ??= new Promise<void>((resolve, reject) => {
        const vs = new URL('assets/monaco/min/vs', document.baseURI).href;
        const script = document.createElement('script');
        let finished = false;
        const timer = setTimeout(
            () => finish(new Error('Editor load timed out')),
            30_000,
        );
        const finish = (error?: Error) => {
            if (finished) return;
            finished = true;
            clearTimeout(timer);
            if (script) {
                script.onload = null;
                script.onerror = null;
                if (error) script.remove();
            }
            if (error) reject(error);
            else resolve();
        };
        const loadEditor = () => {
            const loader = window.require;
            if (!loader)
                return finish(new Error('Editor loader is unavailable'));
            loader.config({ paths: { vs }, urlArgs: MONACO_QUERY });
            loader(
                ['vs/editor/editor.main'],
                () => {
                    ignoreStoppedWorkerErrors(globalThis.MonacoEnvironment);
                    withoutScriptWorker(window.monaco?.languages);
                    finish();
                },
                finish,
            );
        };
        if (window.require) return loadEditor();
        script.src = `${vs}/loader.js?${MONACO_QUERY}`;
        script.onload = loadEditor;
        script.onerror = () => {
            script.remove();
            finish(new Error('Could not load the editor'));
        };
        document.head.appendChild(script);
    }).catch((error: unknown) => {
        // The AMD loader caches failed modules; clear them before another attempt.
        window.require?.reset?.();
        loading = undefined;
        throw error;
    }));
}
