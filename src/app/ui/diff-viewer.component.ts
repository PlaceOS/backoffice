/// <reference path="../../../node_modules/monaco-editor/monaco.d.ts" />

import {
    AfterViewInit,
    Component,
    DestroyRef,
    ElementRef,
    inject,
    input,
    OnChanges,
    signal,
    SimpleChanges,
    viewChild,
} from '@angular/core';
import { AsyncHandler } from '../common/async-handler.class';
import { loadMonaco } from '../common/monaco';
import { SettingsService } from '../common/settings.service';
import { TranslatePipe } from './translate.pipe';

@Component({
    selector: 'diff-viewer',
    template: `
        @if (load_error()) {
            <p role="alert">{{ 'COMMON.EDITOR_LOAD_ERROR' | translate }}</p>
            <button type="button" (click)="reload()">
                {{ 'COMMON.RETRY' | translate }}
            </button>
        }
        <div
            class="select-initial relative h-128 w-full border border-gray-300"
            editor
            #editor
        ></div>
    `,
    styles: [``],
    imports: [TranslatePipe],
})
export class DiffViewerComponent
    extends AsyncHandler
    implements AfterViewInit, OnChanges
{
    private _settings = inject(SettingsService);
    private _destroy_ref = inject(DestroyRef);
    private _load_id = 0;
    public readonly load_error = signal(false);

    /** Original version of the document */
    public readonly original = input('');
    /** Newer version of the document */
    public readonly modified = input('');
    /** Input language for syntax highlighting */
    public readonly lang = input('yaml');

    private _editor: monaco.editor.IStandaloneDiffEditor | null = null;

    private readonly _editor_el =
        viewChild<ElementRef<HTMLDivElement>>('editor');

    public ngAfterViewInit() {
        this._createEditor();
    }

    public ngOnChanges(changes: SimpleChanges) {
        if (changes.original || changes.modified) {
            this._updateModel();
        }
    }

    /** Retry creating the editor after Monaco failed to load */
    public reload() {
        this._createEditor();
    }

    private async _createEditor() {
        const load_id = ++this._load_id;
        this.load_error.set(false);
        try {
            await loadMonaco();
        } catch {
            if (!this._destroy_ref.destroyed && load_id === this._load_id) {
                this.load_error.set(true);
            }
            return;
        }
        if (this._destroy_ref.destroyed || load_id !== this._load_id) return;
        this.unsub('models');
        this.unsub('editor');
        this._editor = monaco.editor.createDiffEditor(
            this._editor_el().nativeElement,
            {
                fontFamily: `"Fira Code Variable", monospace`,
                theme:
                    this._settings.get('theme') === 'dark' ? 'vs-dark' : 'vs',
                readOnly: true,
                // Monaco watches the container size, so resizes need no rebuild
                automaticLayout: true,
            },
        );
        this.subscription('editor', () => this._editor.dispose());
        this._updateModel();
        monaco.editor.remeasureFonts();
    }

    private _updateModel() {
        if (!this._editor) return;
        const m_model = monaco.editor.createModel(
            this.modified(),
            'text/plain',
        );
        const o_model = monaco.editor.createModel(
            this.original(),
            'text/plain',
        );
        this._editor.setModel({
            original: o_model,
            modified: m_model,
        });
        // Replacing the subscription disposes the old models, after the editor lets go of them
        this.subscription('models', () => {
            m_model.dispose();
            o_model.dispose();
        });
    }
}
