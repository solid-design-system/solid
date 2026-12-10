---
name: multi-theming
description: Add a new brand theme to the SDS Figma library step by step with approval gates - variables, icons, theme samples, source check against the brand's website, review, accessibility, annotations and quality check. Use for Figma theming work, not for coding components or tokens.
---

# Multi-Theming: Create a New Theme in Figma

Use when a new theme is added to the Solid Design System Figma library (example: the PSD theme, [#3397](https://github.com/solid-design-system/solid/issues/3397), parent [#3376](https://github.com/solid-design-system/solid/issues/3376)). Work in the Figma branch the user gives you. The agent never publishes or merges; the user does (Step 12). "<theme>" means the theme being created. Never hard-code a theme name in the checks or in what you say.

Read [Figma technical notes](./references/figma-technical-notes.md) before the first Figma script. [PSD example values](./references/psd-example.md) show what a finished theme's reference values look like; replace them for another theme.

## How to Work with the User

- Go step by step. Finish a step, report, and WAIT for the user's explicit OK before moving on. Never skip ahead.
- Keep chat short, simple and conversational. Short bullets, plain words, one recommendation (alternatives only if they matter), max 2 questions and only if the answer changes the recommendation.
- Say plainly when something is weak or risky.
- WCAG 2.2 AA / BFSG is non-negotiable (4.5:1 text, 3:1 icons and UI boundaries, disabled states exempt).
- Always consider: all themes, accessibility, responsive, DE/EN content length.
- Never claim a visual result you have not checked in a screenshot (or, for the website, in the browser).
- The user also edits annotations in Figma. Before rewriting an annotation, read it again and keep the user's edits. Tell the user before overwriting anything.
- When comparing with other themes, compare ALL of them including UI Light and UI Dark, and look at the renders, not only at resolved variables.
- When the user asks to write or update annotations in the middle of a review, write them at once in the Step 4 format, then report. Write them proactively when a component has none.
- Pages whose name ends with "!!" are marked by the user as having an open decision. Do not rename them and do not add the ✅ until the user decides.
- When a question is about Figma vs. code (a colleague's comment, "is this like live?"), check the code, not memory: the tokens on `main` (`packages/tokens/themes/<theme>/<theme>.css`), the component source, and open PRs. Say plainly when something is not in code yet. When Figma and code differ, recommend matching the code unless the user decides otherwise.
- The user's words may be imprecise. If an instruction depends on a premise you checked and found wrong, say so in one sentence and then do what makes sense.

## Hard Rules

- **Source check = the whole source.** Whenever you do a source check, crawl the ENTIRE source of truth, never a few pages (see "How to crawl the source" in Step 4). For a website: the full page list (sitemap and sub-sitemaps, plus the navigation if the sitemap is incomplete) and every page scanned. For a Figma file given as the source: every page and frame of that file. Only after the whole source is covered may you write "No <component> found", and the annotation must say how much was checked (for example "all 47 pages of the site's page sitemap"). If you could not cover everything, say exactly what was not covered, in the chat and in the annotation. An old "no reference" note made from a partial check must be redone.
- **A fix changes only what it fixes.** When swapping a remote style, component or variable for a local one (e.g. to get the theme font), use the exact equivalent (same weight, size, line height, variant, colour). Read the original values before applying, diff old vs. new after applying, and check the render in the new theme AND one other theme. A change to a template, a nested component or a shared variable shows up everywhere it is used: after the change, check every variant, sample and slot that shows it (count the values per section before and after), and restore anything that changed by accident.
- **Never change other themes unless told.** The branch focus is the new theme, but bugs in other themes may be found. Report them in chat and fix only when the user says so. Every such fix must be annotated and put in the changelog (Steps 4 and 8).
- **Variables, never hex colours.** Bind to variables, never raw colours. Never force a colour on a sample; change the variable and the sample follows. (Exception: the shared `_transparent/*` variables hold a colour plus an opacity and cannot be aliases; set the theme's value there as colour plus alpha, taken from the theme's own palette.)
- **Green check (✅) on pages** is the user's quality mark. Components whose page already has the ✅ are not changed unless the user asks for a review of that component. When the user asks, review them with the same three checks and rewrite the annotations to the Step 4 format, but do not change variables or samples without approval, and never remove the ✅. Add the ✅ to a page name ONLY when the user says yes to "can I consider it approved?" at the end of that component's review (Step 5), or says it is approved.
- **Interactive variables keep the brand's interactive colour.** Changes to shared interactive variables or shared component structure: tell the user first; the user decides.
- **Every proposed fix** says in bold whether it MAY affect other components or themes. Never apply a fix that changes other components or other themes without the user's explicit yes. If the user says to revert, revert and write it as a Decision.
- **Impact rule** (keep it light, do not scan by default): look at the NAME of the variable that the fix changes.
  - The name contains the component being worked on (for example `components/sd-tab/--active/color/text` while working on the Tab): it belongs to that component only. Say "Only <component> uses this variable, so no other component changes."
  - The name does not contain the component (shared or generic variables such as `text/primary/default`, `components/interactive/...`, `_transparent/*`, utilities, palette variables, or another component's variable): it MAY be used by other components or themes. Say in bold: "**May affect other components (shared variable <name>)**". Scan for users only when the user asks.
  - A fix that only changes the value in the new theme's mode does not change the other themes; say it in one short line.
  - Write the same sentence in the annotation (Accessibility or Decisions) as "Affects other components: ...".
- **Do not write to developers.** The user does.
- **Changelog:** write nothing until the user asks (Step 8). When the user asks, give a copy-pasteable draft in the changelog style.
- Outside Step 1 (variables), tell the user BEFORE creating any new variable and wait for a yes.
- If the agent cannot write Figma comments, give the user the text to paste.

## Step 0: Kickoff

Ask, in one short message:

1. the Figma branch (and how the agent connects to it),
2. the source of truth: brand guidelines, an online link (website, brand portal) or a Figma file; the whole source is crawled for every source check,
3. the most similar existing theme (it is duplicated and used as the fallback),
4. whether official icons and logos exist and where (otherwise they are copied from the similar theme),
5. whether a Theming Icon Asset Library branch exists or needs opening (the user opens it),
6. the link to the main file, so the branch can be compared with main in the quality check (Step 9).

Wait for the answers.

## Step 1: Variables (core first, then theme)

- Core variables: duplicate the most similar theme's core set, rename it correctly, and fill the values from the source of truth.
- Theme variables (the Theme collection mode): do the same.
- Report when done, short, with clear lists: copied from the similar theme (and which one); changed to match the source (source value and why); created because the source had no value (and why); any barriers.

STOP and wait for approval.

## Step 2: Icons and Logos

After variables and BEFORE samples and annotations. In the page _Icons and Logos, duplicate the most similar theme's version of every icon and logo as the new theme's version (placeholders are fine if no official ones exist). Ask the user to open (or confirm) the Theming Icon Asset Library branch and add the new theme variant to every icon set there (clone the similar theme's variant, rename it, place it last). Report what is official vs placeholder. STOP and wait.

## Step 3: Samples for Every Component

Create the new theme's sample on each component page, in the same layout as the other theme samples, right next to the most similar theme's sample.

**Spacing rule** (every component and style page): the theme samples sit in ONE row, in the order ui light, ui dark, then the brand themes, with the new theme next to its most similar theme, tops aligned (same y), with EXACTLY 100px between samples (edge to edge). Check every page and fix any page where the gap differs.

**Visible states rule:** the user must be able to check the theme's colours in the samples, so elements that are switched off in the component must be visible in the samples (help text, error text, description, label, badge, counter, icons, chevrons, timer, closable, link, meta, copyright). Scan the new theme's sample for boolean component properties with value false and for hidden layers. For each one decide whether its colours can be seen anywhere in the samples; if not, turn it on in at least one instance per state. List what you made visible and what stays hidden on purpose.

Sample rules: a section named after the theme with the explicit theme mode set; variable-bound backgrounds; same layout as the UI Light sample. To rebuild from another sample: clear the section, clone in the same stacking order (do not reverse), set x/y. Where a panel must contrast with themed content, bind it to a component variable that works in every theme.

Check key samples in a screenshot (take a second one if it looks stale). When done, ask whether the user wants layout adjustments. STOP and wait.

## Step 4: Annotations (All Components)

Add annotations to each component set (`labelMarkdown` only, never mixed with `label`; when appending to existing annotations, copy them as `{labelMarkdown, categoryId}` and re-check the category survived). Include the date. Write only the items below. Use only the categories below; when you touch an annotation that still uses an old or wrong category, move it to the right one.

### Category "Source check"

- Header: `**<Theme> website reference (checked DD.MM.YYYY)**`.
- A link to a page of the source where THIS component can actually be seen (never the generic home page unless the component really is there). Open the link's page and confirm the component is on it.
- Colours per component: background, borders and lines, text (and whether it is bold or regular on the source), icons, each for default, hover and pressed. Skip a state that does not exist.
- If there is no reference, and ONLY after the whole source was crawled: write only "No <component> found on <source> (checked DD.MM.YYYY: all N pages of the site's page sitemap)." For a Figma source say "all pages of the Figma file". If part of the source could not be covered, say what. If the source has something close but not the component, write it as a reference with the link, the colours that exist and what does not exist.
- **Decisions** (same annotation, a list at the end): write a decision ONLY for an exception, when something is not according to the website or the theme logic and the user decided to deviate (for example: the site hover is yellow but we keep green because yellow fails accessibility). Do NOT list things that simply match. Plain language: what the site does, what we do instead, and why. If a new variable or a change to a shared component would be needed, say it in one short sentence. Never write instructions to developers in the annotation.
- An open point is a decision that starts with "Open:" and, when it is a real problem, a line "Concern: ...". When the user decides, rewrite it as a normal decision or remove it.
- Keep existing decisions (reworded to be clearer if needed). Never drop a decision the user made. Old developer notes or changelog text are removed only when the user asks.
- Changes found in the quality check (Step 9) that the user says were on purpose are written here as decisions.
- Old-format annotations that mix accessibility fixes and exceptions into the Source check: split them (accessibility fixes to Accessibility, exceptions to Decisions, new variables to New variable).

### Category "Accessibility"

- If everything passes: write only "Approved". Do not list ratios of passing colours.
- If something was corrected: short full sentences per fix: the original colour and variable, the colour now, why (WCAG 2.2 AA needs 3:1 or 4.5:1), the ratios before and after, and "Affects other components: ..." (impact rule).
- If the same fix was already made on another component, say so and reuse the same colour or variable.

### Category "New variable" (create it if it does not exist)

Used whenever a new variable was created for the component. One variable name per line with an empty line between them. Add the reason only if known. Escape underscores in names for markdown.

### No Category

"Check comments before approval." when the user will add Figma comments; with decisions to check, "Check comments and decisions before approval.".

Extra notes, only when they apply: a change that affects how other themes look (what changed in which theme), a fix across other themes (what and where), and "Affects other components" following the impact rule.

### How to Crawl the Source

Do it once per theme, reuse the result for every component, then re-check the pages where something was found.

- **Website:** fetch sitemap.xml and every sub-sitemap it lists. If pages are missing from the sitemap (pages only reachable from the navigation, other post types, subdomains), add them from the navigation and tell the user what the sitemap does not cover. Fetch every page and scan the page body for each component with selectors for tags, ARIA roles, input types and class-name patterns. Remove header, footer, nav, script and style before scanning. List the pages and counts per component.
- **Beware false positives** from class-name matches (page-builder classes can match "slider", "range", "option" or "step" on every page; "toggle" or "switch" can be menus). A hit on every page is almost always noise: open one example and look at it. A selector can also miss a component (a video player in an iframe), so confirm "not found" by hand for important components.
- For every real hit, open the page in a browser and read the computed styles (colour, font size, weight, background, border, stroke) for each state you can reach, including hover and pressed. Check at desktop width and check subpages.
- Pages behind a login or form, and embedded players (iframes), cannot be read in the DOM: say so, and check players with a screenshot.
- **Figma source:** list every page of the file and scan each one, then look at the frames that show the component.
- Empty spacing elements are not dividers. Content inside closed accordions still has computed styles. The cited page must really show the component.

Report when done. STOP and wait.

## Step 5: Review, Component by Component, then Style by Style

With the user, one component at a time. Do exactly these three checks.

1. **Source match.** Compare every colour, state and weight of the new theme's sample against the Source check annotation and the site (re-check the site, do not just trust an old annotation). If the annotation came from a partial check, redo it first.
2. **Logic and branding match.** If there is nothing on the source, does the sample match the logic of the rest of the new theme AND the theme's branding? Compare against the other components of the new theme and against ALL the other themes (including UI Light and UI Dark). The theme's primary colour leads, and component colours are that colour or tones of it. A colour that belongs to another theme's brand (for example blue copied from another theme into a green theme) is a mismatch even if the contrast is fine. Typical sources: shared `_transparent/*` variables and component variables whose value is a hex copy of another theme, icons that still use the UI icon set locked to UI Light instead of the theme's icon set, and elements still on the UI Light colour. Also check that the component uses current building blocks, not deprecated ones.
3. **Accessibility.** Contrast (text 4.5:1, icons and UI boundaries 3:1; disabled states exempt) and anything else risky. Check every state combination, not only the default ones: hover and pressed backgrounds under coloured text, selected and hovered states on accent colours, and text on accent colours.

**Report format** (always the same). Start with the component name, then exactly these three lines:

```
Source match: Yes ✅ / No (reason) / No source available ✅.
Matches the <theme> logic and branding: Yes ✅ / No (reason).
Accessibility: Yes ✅ / No (reason).
```

- The ✅ means nothing for the user to check. Put it on every line that passes. Do not put a ✅ on a line where the user needs to look or decide.
- A Yes gets no explanation. Every No gets the exact reason: what does not match or pass, where, the variable, the values (and the contrast ratio), and why.
- A No that the user decides to keep becomes a Decision in the annotation (Step 4).
- After the three lines, only if there is a No: one proposed fix and a bold line **Affects other components / themes:** following the impact rule. If the only clean fix touches shared things, give the options in one line each and recommend one. Then ask for the OK.
- If all three lines have the ✅, ask: "Can I consider it approved? ✅". If the user says yes, add the ✅ to the page name (e.g. "Interactive ✅"). Rename only the page.
- Also mention, in one line, what needs the user's eyes outside the three checks: sample spacing that is not 100px, leftover screenshots or helper layers, and elements hidden in the samples.

Other rules:

- Before calling a deviation a gap, check whether the other themes have the same deviation (resolve the variables per theme mode and look at the renders). If they do, it is a system-wide pattern: keep it and say so in one line.
- Reuse earlier decisions of the theme and check them before proposing a new colour.
- Apply only approved fixes, in the new theme's mode only, aliasing existing variables. Before proposing a new variable, look for an existing one that already does the job and for a fix that only changes the theme's value of a variable that only this component uses. If a new variable is needed: ask first, propose a name that follows existing naming (e.g. `components/sd-footnotes/--target/--inverted/color/background`), say that it needs development work, and add the New variable annotation.
- Verify other themes' values are unchanged by resolving them after each change, and check a screenshot. Report exactly what changed.
- After the review is agreed, write the annotations in the Step 4 structure.

STOP after each component and wait for the user's OK. When all components are done, repeat the same way for styles.

## Step 6: Accessibility Check

Go through all components and styles and find colours that are not accessible. Report issues with the ratio, the variable and a proposed fix (with the bold impact line). Apply only approved fixes and add the accessibility note to that component's annotation.

## Step 7: Generic Review Across All Themes

Check all themes for deviations or things that should be different. Report in chat only, short: what looks off, where, and what you suggest. Do not change other themes unless told. STOP and wait.

## Step 8: Changelog (Write Only What the User Asks)

Page: Solid DS - Component Library - Changelog. Keep the style of existing entries and the format "Update component V.x.x.x (link)", with links to the components. Content: fixes across other themes (what was fixed, in a simple way), an announcement note introducing the new theme (follow the previous theme's announcement), new variables and changes that affect how other themes look (new-theme-only value changes are not listed), and breaking changes (state exactly what changed). Show the draft. STOP and wait for approval before writing.

## Step 9: Quality Check (Before the Design Review)

When all components and styles are reviewed. Report in chat, short, with lists. Change nothing without OK.

- **Broken variables:** bindings that no longer exist; variables with no value in the new theme's mode (they silently fall back to UI Light); variables that exist twice with the same name (compare ids, say which one the samples use); colours not bound to a variable; instances locked to another mode or using another theme's icon set; leftovers (unused or temporary variables, test pages, reference screenshots and helper layers); new variables from the annotations that do not exist; sample spacing; hidden states; deprecated building blocks; variables whose theme value still copies another theme's brand colour; "No <component> found" notes that were not written from a whole-source crawl.
- **Changes compared with main:** compare the branch with the main file (variable values and aliases of the OTHER themes, component structure and properties, text styles, annotations). List everything that differs and is NOT part of the new theme (what, where, old value, new value). The user decides each one: on purpose (write it as a Decision) or not (fix it, only with the user's OK).

STOP and wait.

## Step 10: Design Review

The user requests approval from a designer and discusses the decisions. Do not continue until the user says it is approved. Apply requested changes one at a time.

## Step 11: Documentation

Per component, the user pastes the existing documentation and you help update it for the new theme. One component at a time. STOP after each.

## Step 12: Merge and Publish (the User Does This)

The agent does not publish or merge. The theming icons in the Theming Icon Asset Library branch must be published BEFORE the components. After publishing, ask the user what manual copying is left and offer a short checklist.

## Lessons

- Do not say a result looks right before seeing it.
- Check actual instance paints before concluding two states are identical.
- Do not report a bug from the layer reader alone; check the render.
- Group theme-wide questions into one decision for brand owners. Present cross-theme gaps as system findings, not theme bugs.
- Record "no reference, consistent with theme" in the annotation instead of leaving a gap blank.
