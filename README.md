# Perfective ESLint Config for Angular

`@perfective/eslint-config-angular` provides
a [shareable ESLint configuration](https://eslint.org/docs/latest/extend/shareable-configs)
for [Angular](https://angular.dev) development.

`@perfective/eslint-config-angular` adds the following ESLint plugins to the
[`@perfective/eslint-config`](https://www.npmjs.com/package/@perfective/eslint-config) configuration:

- [`@angular-eslint/eslint-plugin`](https://github.com/angular-eslint/angular-eslint);
- [`@angular-eslint/eslint-plugin-template`](https://github.com/angular-eslint/angular-eslint)
  (with `@angular-eslint/template-parser` for the `*.component.html` templates);
- [`eslint-plugin-rxjs-x`](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-x)
  (optional in `@perfective/eslint-config`, always enabled for Angular);
- [`eslint-plugin-rxjs-angular-x`](https://github.com/JasonWeinzierl/eslint-plugin-rxjs-angular-x).

To simplify configuring ESLint support in IDEs and editors,
the severity of all fixable rules is a warning.
It allows distinguishing errors that have to be fixed manually from issues that will be fixed automatically.

## Setup

> **Important:** `@perfective/eslint-config-angular` supports only the ES module syntax.
> If your project uses CommonJS by default,
> use the `eslint.config.mjs` file instead of `eslint.config.js` to run it in the ESM mode.

> **Note:** `@perfective/eslint-config-angular` requires ESLint v10 and Node.js `^22.22.2 || >=24.15.0`.

1. Install `@perfective/eslint-config-angular` as a dev dependency:

    ```bash
    npm install --save-dev @perfective/eslint-config-angular
    ```

    Required peer dependencies are installed automatically.

2. Import `perfectiveEslintAngularConfig` into `eslint.config.js`:

    ```javascript
    import { perfectiveEslintAngularConfig } from '@perfective/eslint-config-angular';

    export default perfectiveEslintAngularConfig();
    ```

3. _Optional:_ Install optional peer dependencies to add tool-specific linting rules.

    ```bash
    npm install --save-dev \
        eslint-plugin-cypress \
        eslint-plugin-jest \
        eslint-plugin-jest-dom \
        eslint-plugin-testing-library
    ```

    Import their configurations into `eslint.config.js`.

    ```javascript
    import { perfectiveEslintAngularConfig } from '@perfective/eslint-config-angular';

    // Optional dependencies.
    import { cypressConfig } from '@perfective/eslint-config/cypress';
    import { jestConfig, jestTypescriptConfig } from '@perfective/eslint-config/jest';
    import { jestDomConfig } from '@perfective/eslint-config/jest-dom';
    import { testingLibraryConfig } from '@perfective/eslint-config/testing-library';

    export default perfectiveEslintAngularConfig([
        cypressConfig,
        jestConfig,
        jestTypescriptConfig,
        jestDomConfig,
        testingLibraryConfig,
    ]);
    ```

    > **Note:** The configuration ignores `*.d.ts` files and `dist` directories.
    > ESLint ignores `node_modules` and `.git` directories.
    > To ignore more files, add a config with `ignores`
    > (see [Ignore Files](https://eslint.org/docs/latest/use/configure/ignore)).

## Packages

The following is the list of available packages and their exports.

### `@perfective/eslint-config-angular`

- `perfectiveEslintAngularConfig(configs: Linter.Config[] = []): Linter.Config[]`
  — creates a list of flat configs.

### `@perfective/eslint-config-angular/typescript-eslint`

- `typescriptEslintNamingConvention(extensions: TypescriptEslintNamingConvention[] = []): TypescriptEslintNamingConvention[]`
  — creates an Angular-compatible configuration with the given extensions
  for the `@typescript-eslint/naming-convention` rule.

Read the [full documentation](https://github.com/perfective/eslint-config-angular/blob/main/README.adoc)
in the repository.
