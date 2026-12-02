# Rebuilding docs/aurora.gif

`scene.html` redraws the pane with the mod's layout and colours, and the example data. `fireworks.js` is a copy of
`fireworks()` from `abacus-aurora/hooks/register.tsx`. `make.js` steps the scene at 8 fps and encodes the GIF.

```bash
npm i playwright gifenc pngjs && node make.js && mv aurora.gif ../aurora.gif
```
