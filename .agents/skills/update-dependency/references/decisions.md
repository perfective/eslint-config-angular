# Rule decisions: conventions distilled from the history

Use this guide to decide how a dependency update changes the configuration.
Look for precedent first: `git log --format='%h %s%n%b' -- src/config/<plugin>`
and `git log -S"'<rule>'" -- src` show how similar rules were handled.
Before v0.24.0 the configs were in `src/rules/`, so also search that path.
When neither this guide nor the history settles a decision, report it as **NEEDS HUMAN**.

## New rules

The default is to **enable** a new rule.
Each `@angular-eslint` update enables every new rule
(for example `e8c9bbc` in v21.1.0, `9f9c331` in v20.7.0, and `c0f2a0c` in v19.8.1).

- Severity follows fixability:
  `'warn'` when the rule has an autofix (:wrench: in the plugin's README, `meta.fixable`),
  `'error'` when it does not (suggestions do not count as a fix).
- Write the options of a rule explicitly when the rule has options,
  as the existing entries do (for example `component-selector` and `directive-selector`).
- Disable a new rule (`'off'` with a comment explaining why) when:
    - it duplicates or conflicts with a rule of `@perfective/eslint-config` or another enabled rule;
    - it is broken upstream: `'off'` with a `// TODO:` comment that describes the failure,
      and a `2+|` note row in the `index.adoc` table.
- A rule that only has a known limitation keeps its severity and gets a `// TODO:` comment.
- A rule that was turned off because it was broken is turned on again when the plugin fixes it
  (history: "Re-enable `@angular-eslint/require-localize-metadata` as an error" in `5ee4ae9`).

## Changed rules

- A rule gained an autofix: change `'error'` to `'warn'`
  (history: "Change `@angular-eslint/use-lifecycle-interface` to a warning, as now it's auto-fixable" in `15f829f`,
  and `@angular-eslint/template/no-interpolation-in-attributes` in `c0f2a0c`).
- A rule lost its autofix: change `'warn'` to `'error'`.
- New options: set them explicitly.
  A stricter value than the old behavior is a newly enabled check: list it in the commit body.
- A renamed rule: rename the entry and its `index.adoc` row in the same commit.

## Deprecated rules

**Current policy** (see "Rule configuration conventions" in `AGENTS.md`):
a deprecated rule keeps its configuration until the plugin removes it,
so consumers are not broken and have time to migrate.

- Keep the severity and the options of the rule.
- Add a comment above the rule: `// Deprecated since vX.Y.Z. Use <replacement>.`
  Without a replacement, the comment is `// Deprecated since vX.Y.Z.`
  (history: `@angular-eslint/no-conflicting-lifecycle` in `2c32b9f`).
- Mark the `index.adoc` row with the `[deprecated]` note instead of the preset,
  and add a `2+|` comment row with the replacement (`Use <replacement> instead.`), when there is one.
- Take the version and the replacement from the plugin's release notes or its README table of deprecated rules.
- When the plugin names a replacement, enable it like any new rule.
- List the deprecation in the commit body
  (``- Add a deprecation comment to the `<rule>` rule (deprecated in vX.Y.Z).``).

Earlier commits turned deprecated rules off
(for example "Disable `@angular-eslint/no-host-metadata-property` as deprecated" in `15f829f`, v18.0.1).
That practice is superseded, so do not follow those commits.

## Removed rules

When a plugin removes a rule, remove its entry from the config, its comment, and its `index.adoc` row.
List the removal in the commit body with the plugin version that removed it;
it goes into the CHANGELOG at the next release
(history: "Remove deprecated rules" in `c0f2a0c`).

## `@perfective/eslint-config` updates

- The base config applies its rules to Angular templates too.
  A base rule that crashes or reports false positives on `**/*.component.html`
  goes into `disabledBrokenRules()` in `angular-template-config.ts`, with a comment
  (history: "Disable `import/unambiguous` for Angular templates" in `3670d4f`).
- Overrides of base rules go into the inline override block in `perfective-eslint-angular-config.ts`
  and into the `src/config/index.adoc` table.
- The `devDependencies` pins of the base config's peers move to the minimum versions of its new
  `peerDependencies` ranges in the same commit.
- When the base config changes its exports, update the imports in `src/` and in `eslint.config.js`
  (history: `413c8a8`, "Remove `rules.js` re-imports from `@perfective/eslint-config`").

## New or removed plugins and peer dependencies

- A peer dependency added, removed, or bumped by a major version needs maintainer approval (**NEEDS HUMAN**).
- A plugin that is unmaintained or does not support the current ESLint major is a maintainer decision
  (history: `0a7a34a` dropped `eslint-plugin-rxjs-angular`,
  and `3a7a463` added `eslint-plugin-rxjs-angular-x` in its place).

## Supported TypeScript and Node.js versions

- `typescript-eslint` (a peer of `@perfective/eslint-config`) states the supported TypeScript range.
  Do not update `typescript` beyond it.
  The CHANGELOG records "_Supports TypeScript vX.Y_" for such updates.
- Dropping a Node.js version is a maintainer decision (**NEEDS HUMAN**).

## Configuration section of the report

The report has a **Configuration** section when the update changes rules or their options:

- The option changes and the behavior changes from the notes.
- The files in this repository that the changes affect:
  the `*-config.ts` file and its `index.adoc` table.
- For each change, whether this update applied it, or what work remains.
- The checks that the config no longer enforces, when a rule is removed or turned off.
- The rules that need a check in an Angular project
  (this repository has no Angular sources or templates).

If the update changes no rules and no options, the report does not need this section.

## The `help wanted` label

Add `help wanted` when the verdict is **NEEDS HUMAN**.
Remove it only when the verdict is not **NEEDS HUMAN**
and every outstanding maintainer decision on the PR is settled.
A Cursor finding still waits when its thread is open
and the newest trusted comment has **NEEDS HUMAN**,
or when the finding has no reply that settles it.
If you cannot confirm that those threads are settled, keep the label.
Renovate does not add this label in this repository (`renovate.json` adds `dependencies` only).

Use exactly one of these commands, with single quotes:

```bash
gh pr edit <number> --add-label 'help wanted'
gh pr edit <number> --remove-label 'help wanted'
```

On a PR that Claude opens in the same run, add the label with `gh pr create --label 'help wanted'`.
The workflows allow only these commands.

## Commit message

```text
Upgrade @angular-eslint to v21.1.0

- Enable `@angular-eslint/prefer-signal-model` as an error.
- Enable `@angular-eslint/template/prefer-at-else` as a warning.
- Change `@angular-eslint/template/<rule>` to a warning, as now it's auto-fixable.
- Add a deprecation comment to the `@angular-eslint/<rule>` rule (deprecated in v21.0.0).
- Remove the `@angular-eslint/<rule>` rule (removed in v21.0.0).
```

- The subject verb follows the dependency's SemVer level: `Patch` / `Update` / `Upgrade`.
- The three `@angular-eslint/*` packages move in one commit titled after `@angular-eslint`.
- Every rule change is its own list item. Never group several rules in one item.
- A removed rule states the plugin version that removed it;
  a deprecated rule states the version that deprecated it and its replacement, when there is one.
- The subject has no backticks: `Patch @perfective/eslint-config to v0.34.1`,
  not ``Patch `@perfective/eslint-config` to v0.34.1``.
- In the body, wrap rule and package names in backticks.

## CHANGELOG and MIGRATION_GUIDE phrasing (used by `prepare-release`)

`CHANGELOG.adoc` uses past tense, one bullet per dependency, with nested bullets per rule:

```asciidoc
* Upgraded `@angular-eslint` to `21.1.0`:
** Enabled the `link:{eslint-angular-rules}/prefer-signal-model.md[@angular-eslint/prefer-signal-model]` rule
as an error.
** Enabled the `link:{eslint-angular-template-rules}/prefer-at-else.md[@angular-eslint/template/prefer-at-else]` rule
as a warning.
+
* Updated `link:https://github.com/perfective/eslint-config[@perfective/eslint-config]`
to `link:{eslint-config-tags}/v0.34.1[0.34.1]`.
```

Rule links use the attributes defined at the top of `CHANGELOG.adoc`
(`{eslint-angular-rules}`, `{eslint-angular-template-rules}`, `{eslint-config-tags}`).
Separate dependency bullets with a `+` line when they have nested bullets.

For a minor release, `MIGRATION_GUIDE.adoc` gets a ``== From `vA.B.0` to `vX.Y.0` `` section.
The section has a "_Disable and gradually enable new rules_" step:
an `eslint.config.js` example with `perfectiveEslintAngularConfig([...])`
that turns `'off'` every newly enabled rule (see "From `v0.26.0` to `v0.27.0`").
API changes get their own step with before/after code.
