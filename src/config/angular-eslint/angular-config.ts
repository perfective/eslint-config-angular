import { ESLint, Linter } from 'eslint';

import angularEslintPlugin from '@angular-eslint/eslint-plugin';
import { typescriptFiles } from '@perfective/eslint-config';

export function angularConfig(): Linter.Config {
    return {
        files: typescriptFiles,
        plugins: {
            '@angular-eslint': angularEslintPlugin as unknown as ESLint.Plugin,
        },
        rules: {
            '@angular-eslint/component-class-suffix': 'error',
            '@angular-eslint/component-max-inline-declarations': ['error', {
                animations: 0,
                styles: 0,
                template: 10,
            }],
            '@angular-eslint/component-selector': ['error', {
                type: 'attribute',
                prefix: 'pf',
                style: 'camelCase',
            }],
            '@angular-eslint/computed-must-return': 'error',
            '@angular-eslint/consistent-component-styles': 'warn',
            '@angular-eslint/contextual-decorator': 'error',
            '@angular-eslint/contextual-lifecycle': 'error',
            '@angular-eslint/directive-class-suffix': 'error',
            // TODO: Does not support tag-specific selector
            '@angular-eslint/directive-selector': ['error', {
                type: 'attribute',
                prefix: 'pf',
                style: 'camelCase',
            }],
            // Conflicts with @typescript-eslint/member-ordering, which puts public fields before private ones
            '@angular-eslint/inject-at-top': ['off', {
                additionalInjectFunctions: [],
            }],
            '@angular-eslint/no-async-lifecycle-method': 'error',
            '@angular-eslint/no-attribute-decorator': 'error',
            '@angular-eslint/no-developer-preview': 'error',
            '@angular-eslint/no-duplicates-in-metadata-arrays': 'error',
            '@angular-eslint/no-empty-lifecycle-method': 'error',
            '@angular-eslint/no-experimental': ['error', {
                ignorePackages: [],
            }],
            '@angular-eslint/no-forward-ref': 'error',
            '@angular-eslint/no-global-document': ['error', {
                checkServices: true,
            }],
            '@angular-eslint/no-implicit-take-until-destroyed': 'error',
            '@angular-eslint/no-input-prefix': ['error', {
                prefixes: ['can', 'is', 'on', 'should'],
            }],
            '@angular-eslint/no-input-rename': ['off', {
                allowedNames: [],
            }],
            '@angular-eslint/no-inputs-metadata-property': 'error',
            '@angular-eslint/no-lifecycle-call': 'error',
            '@angular-eslint/no-output-native': 'error',
            '@angular-eslint/no-output-on-prefix': 'error',
            '@angular-eslint/no-output-rename': 'warn',
            '@angular-eslint/no-outputs-metadata-property': 'error',
            '@angular-eslint/no-pipe-impure': 'error',
            '@angular-eslint/no-queries-metadata-property': 'error',
            '@angular-eslint/no-uncalled-signals': 'error',
            '@angular-eslint/pipe-prefix': ['error', {
                prefixes: ['pf'],
            }],
            '@angular-eslint/prefer-host-metadata-property': 'error',
            '@angular-eslint/prefer-inject': 'error',
            // TODO: With allowExplicitOnPush: false, the fixer removes an import that is still in use,
            //  and an explicit OnPush that overrides a spread.
            //  With allowExplicitOnPush: true, the "Remove `changeDetection`" suggestion also removes
            //  the ChangeDetectionStrategy import that is still in use: remove the property manually.
            '@angular-eslint/prefer-on-push-component-change-detection': ['error', {
                allowExplicitOnPush: true,
            }],
            '@angular-eslint/prefer-output-emitter-ref': 'error',
            '@angular-eslint/prefer-output-readonly': 'error',
            // TODO: The fixer drops spread properties (e.g. `...provider` with `useFactory`) of @Injectable()
            '@angular-eslint/prefer-service-decorator': 'off',
            // TODO: When the input has an alias, the fixer renames the output to the alias with the "Change" suffix
            '@angular-eslint/prefer-signal-model': ['error', {
                useTypeChecking: false,
            }],
            '@angular-eslint/prefer-signals': 'warn',
            // TODO: With allowExplicitStandalone: false, the fixer removes `standalone: true` that overrides a spread
            '@angular-eslint/prefer-standalone': ['error', {
                allowExplicitStandalone: true,
            }],
            // TODO: checkResources matches any function named resource() or rxResource(), not only the Angular API
            '@angular-eslint/reactive-context-must-read-signal': ['error', {
                checkResources: true,
                followLocalCalls: false,
            }],
            // TODO: Does not support outside directory paths (e.g. ../common.scss)
            '@angular-eslint/relative-url-prefix': 'error',
            '@angular-eslint/require-lifecycle-on-prototype': 'error',
            '@angular-eslint/runtime-localize': 'error',
            '@angular-eslint/require-localize-metadata': ['error', {
                requireCustomId: true,
                requireDescription: false,
                requireMeaning: false,
            }],
            // TODO: The fixer drops spread elements (e.g. `...provider` with `useFactory`),
            //  and allowUnconfiguredProperties: false reports quoted keys as "undefined"
            '@angular-eslint/sort-keys-in-type-decorator': ['off', {
                /* eslint-disable @typescript-eslint/naming-convention -- existing properties */
                Component: [
                    'selector',
                    'imports',
                    'standalone',
                    'templateUrl',
                    'template',
                    'styleUrl',
                    'styleUrls',
                    'styles',
                    'providers',
                    'changeDetection',
                    'encapsulation',
                    'viewProviders',
                    'host',
                    'hostDirectives',
                    'inputs',
                    'outputs',
                    'animations',
                    'schemas',
                    'exportAs',
                    'queries',
                    'preserveWhitespaces',
                    'jit',
                    'moduleId',
                    'interpolation',
                ],
                Directive: [
                    'selector',
                    'standalone',
                    'providers',
                    'host',
                    'hostDirectives',
                    'inputs',
                    'outputs',
                    'exportAs',
                    'queries',
                    'jit',
                ],
                Injectable: ['providedIn', 'useClass', 'useExisting', 'useFactory', 'useValue', 'deps'],
                NgModule: ['id', 'imports', 'declarations', 'providers', 'exports', 'bootstrap', 'schemas', 'jit'],
                Pipe: ['name', 'standalone', 'pure'],
                allowUnconfiguredProperties: false,
                /* eslint-enable @typescript-eslint/naming-convention */
            }],
            '@angular-eslint/sort-lifecycle-methods': 'error',
            '@angular-eslint/use-component-selector': 'error',
            '@angular-eslint/use-component-view-encapsulation': 'error',
            '@angular-eslint/use-injectable-provided-in': ['error', {
                allowProvidedInNull: false,
            }],
            '@angular-eslint/use-lifecycle-interface': 'warn',
            '@angular-eslint/use-pipe-transform-interface': 'warn',
        },
    };
}
