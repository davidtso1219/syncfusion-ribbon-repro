# Syncfusion DocumentEditor Ribbon teardown crash

`DocumentEditorContainerComponent` with `toolbarMode="Ribbon"` throws when
its DOM subtree is detached from `document` before React unmounts it:

```
TypeError: null is not an object
  (evaluating 'document.getElementById(this.ribbonId + FONT_SIZE_ID).value')
```

## Versions

- `@syncfusion/ej2-react-documenteditor` 33.1.47
- `@syncfusion/ej2-base` 33.1.45
- `react` / `react-dom` 19.2.4

## Run

```bash
npm install
npm run dev
```

## Repro

Open the dev URL with the devtools console visible.

1. Click **Mount**, wait for the ribbon to render, click **Unmount**.
   → clean, no errors.
2. Click **Mount**, wait for the ribbon to render, click
   **Unmount (detach DOM first)**.
   → crashes with the error above.

The only difference between the two tests is whether the container is
still in `document` when `root.unmount()` runs.
