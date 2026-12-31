# Bundle size maintenance

Build with statistics in a separate directory:

```sh
NX_DAEMON=false bunx nx build backoffice --configuration=production --outputPath=/tmp/backoffice-bundle --stats-json --skip-nx-cache
```

The initial budget covers the Angular entry files. Check copied assets and the
service worker manifest as well. They can add downloads outside that budget.

## Icon fonts

The fonts in `src/fonts` retain all icon names, including names supplied by
the server. They use optical size 24, weight 400, fill 0, and grade 0. The app
does not set `font-variation-settings`. The source is `material-symbols` 0.39.3.
The build bundles the fonts through `src/fonts/material-symbols.css` with hashed
names. The license is in `public/assets`.

After updating `material-symbols`, regenerate the fonts and review the rendered icons:

```sh
python3 -m venv /tmp/backoffice-font-tools
/tmp/backoffice-font-tools/bin/pip install 'fonttools[woff]==4.61.1'
/tmp/backoffice-font-tools/bin/python config/build-icon-fonts.py
/tmp/backoffice-font-tools/bin/pip install brotli
PATH="/tmp/backoffice-font-tools/bin:$PATH" bun config/icon-subset.ts
```

The last command makes the default subset font again from the new fonts.

Normal builds use the checked-in fonts and do not require Python or network access
to generate them. Do not add the original variable fonts to the build asset list.

The `styles` list in `project.json` bundles `@fontsource-variable/rubik` and
`@fontsource-variable/fira-code`. Use the `Rubik Variable` family for interface
text and `Fira Code Variable` for code.

## Editors and highlighting

Settings and diff editors call `loadMonaco()` before using its API. The loader
shares concurrent requests, has a 30-second timeout, and permits retry. Components
must check whether they were destroyed before creating an editor after the load.

`markdown-languages.ts` lists the existing web languages and aliases explicitly.
Add new language loaders there. Only `github-dark` is packaged. Shiki uses the
JavaScript regex engine, so the Oniguruma wasm is not downloaded. Importing the
Shiki web preset at runtime also brings its unused theme registry into the build.

The markdown pipe loads `markdown-render.ts`, which holds marked and Shiki, on
first use. Pages without markdown do not download them. Do not import that file
statically.

## Themes and caching

The app does not use Angular Material. The shared controls are in
`src/app/ui/controls`, and their styles and the theme colors are in
`src/styles.css`.

The service worker prefetches the app shell. It downloads optional JavaScript
chunks only when requested. An unvisited page can require a network connection;
do not assume every route is available offline immediately after installation.

Keep the upload permissions dialog behind its dynamic import. The global upload
list must not import its form components at startup.
