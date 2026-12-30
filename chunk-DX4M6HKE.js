// node_modules/monaco-editor/package.json
var version = "0.54.0";

// src/app/common/monaco.ts
var MONACO_QUERY = `v=${version}`;
var loading;
function ignoreStoppedWorkerErrors(environment) {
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
      created.addEventListener("error", (event) => {
        if (stopped) event.preventDefault();
      });
    });
    return worker;
  };
}
var SCRIPT_WORKER_FEATURES = {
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
  inlayHints: false
};
function withoutScriptWorker(languages) {
  const typescript = languages?.typescript;
  typescript?.javascriptDefaults?.setModeConfiguration(
    SCRIPT_WORKER_FEATURES
  );
  typescript?.typescriptDefaults?.setModeConfiguration(
    SCRIPT_WORKER_FEATURES
  );
}
function loadMonaco() {
  if (loading) return loading;
  if (window.monaco?.editor) return Promise.resolve();
  return loading ??= new Promise((resolve, reject) => {
    const vs = new URL("assets/monaco/min/vs", document.baseURI).href;
    const script = document.createElement("script");
    let finished = false;
    const timer = setTimeout(
      () => finish(new Error("Editor load timed out")),
      3e4
    );
    const finish = (error) => {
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
        return finish(new Error("Editor loader is unavailable"));
      loader.config({ paths: { vs }, urlArgs: MONACO_QUERY });
      loader(
        ["vs/editor/editor.main"],
        () => {
          ignoreStoppedWorkerErrors(globalThis.MonacoEnvironment);
          withoutScriptWorker(window.monaco?.languages);
          finish();
        },
        finish
      );
    };
    if (window.require) return loadEditor();
    script.src = `${vs}/loader.js?${MONACO_QUERY}`;
    script.onload = loadEditor;
    script.onerror = () => {
      script.remove();
      finish(new Error("Could not load the editor"));
    };
    document.head.appendChild(script);
  }).catch((error) => {
    window.require?.reset?.();
    loading = void 0;
    throw error;
  });
}

export {
  loadMonaco
};
//# debugId=45c30c8e-e619-52fe-88de-0c61cf3e3609
//# sourceMappingURL=chunk-DX4M6HKE.js.map
