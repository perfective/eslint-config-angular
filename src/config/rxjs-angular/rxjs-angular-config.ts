import { Linter } from 'eslint';
import eslintPluginRxjsAngular from 'eslint-plugin-rxjs-angular-x';

import { Glob, typescriptFiles, typescriptLanguageOptions } from '@perfective/eslint-config';

export function rxjsAngularConfig(files: Glob[] = typescriptFiles): Linter.Config {
    return {
        files,
        languageOptions: typescriptLanguageOptions(),
        plugins: {
            'rxjs-angular-x': eslintPluginRxjsAngular,
        },
        rules: {
            'rxjs-angular-x/prefer-async-pipe': 'error',
            // Conflicts with rxjs-angular-x/prefer-async-pipe, which disallows subscribe() calls in components
            'rxjs-angular-x/prefer-composition': 'off',
            // Conflicts with rxjs-angular-x/prefer-async-pipe, which disallows subscribe() calls in components
            'rxjs-angular-x/prefer-takeuntil': 'off',
        },
    };
}
