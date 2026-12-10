# Figma Technical Notes

## Running Scripts

Any tool that runs Figma Plugin API scripts in the branch works (the Figma MCP, or a local plugin bridge such as figma-ds-cli). A local plugin bridge has no MCP rate limit, which helps with the page-by-page scans in Steps 3, 4 and 9, and can load local fonts.

- Check the file before every session and after every switch: run a script that returns `figma.root.name` and compare it with the branch name. Two branches can have the same name, so check a node you know. Guard every write script with this check.
- A bridge that serves several files can move a file to another port or connection when files reconnect. Find the connection by file name before each call.
- Scripts often have output and time limits: scan page by page and in chunks.
- Screenshots: export the node (`node.exportAsync({format: 'PNG', constraint: {type: 'SCALE', value: 2}})`) and look at it. A screenshot taken right after a change can still show the old colours, so take another.
- With the Figma MCP, one page switch per call is the safe rule.

## Theme Collection and Annotation Categories

- Theme collection `VariableCollectionId:43174:55999`. Modes: UI Light `43174:13`, UI Dark `43174:14`, VB `44883:0`, PSD `72063:0`, SP `66194:0`, BB `56479:0` (check for newer ones).
- Annotation categories (`figma.annotations.getAnnotationCategoriesAsync`): Source check `72397:0`, Accessibility `38905:2`, New variable `72443:0`, Breaking change `72810:0`. Check the list in the file; an older Source check category exists and must be moved to the current one.

## Plugin API Notes

- Resolve variables through alias chains and fall back to the default mode of the variable's own collection. The resolver and the layer reader can disagree with the render (nested icon variables from the remote library, or a text fill in a nested instance reported as unbound hex), so verify with screenshots before reporting a bug.
- Finding who uses a variable (only when asked): scan the main components (not instances, not the theme sample sections) on every page for `boundVariables.color.id`, and scan all local variables for `VARIABLE_ALIAS` values that point to it. Instances inherit the change, which is intended.
- Shared `_transparent/*` variables are colour plus opacity values, not aliases, and in a copied theme they keep the other theme's brand colour. Set the theme's value with its own palette colour and the same alpha. Check who uses the variable first.
- Duplicate same-name variables: when the sample and the variable list disagree, compare variable ids and report it instead of fixing it.
- Headline font weight comes from the shared variable `utilities/font-weight/bold`; changing it for one theme affects all bold text.
- Component variables copied from a similar theme can keep that theme's brand colours. Check which utility variable each one points to, not only the resolved value.
- Explicit variable modes on instances from a remote (published) library collection can lock them to UI Light. A new theme's icons come from the Theming Icon Asset Library branch until it is published.
- Remote vs. local styles: a remote text style can show the default font in every theme, while the local style with the same name is bound to theme variables. Swap to the local style with exactly the same weight and size.
- Icons: the visible colour comes from the colour layer of the icon wrapper; the icon shapes underneath are only a mask. Change the colour layer, never bind or colour the masked shapes (with a semi-transparent colour the opacity is applied twice and the icon gets lighter).
- Nested instance visibility overrides can hide or show things: scan nested nodes too.
- Binding a fill: `figma.variables.setBoundVariableForPaint(paint, 'color', variable)` and assign `node.fills = [paint]`. A binding change in a main component or template changes every theme; a value change in one mode changes only that theme.
- Swapping a nested instance: `instance.swapComponent(variantComponent)`, then set the variant properties explicitly with `setProperties` and check them afterwards, set the text property, and rename the layer (it keeps the old name). The samples are instances of the template, so they follow; verify in every theme section.
- Resizing component sets with SCALE constraints scales children: set constraints to MIN first. Cloning a variant appends it in place; use `appendChild` to make it last.
- Browser scripts on the source website: reset the viewport to desktop when finished. Page-name regex filters can over-match (e.g. `^tab` matches Table Cell).
