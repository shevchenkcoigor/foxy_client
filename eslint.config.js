import js from '@eslint/js';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
    globalIgnores(['dist', '**/*.{js,cjs,mjs}']),
    {
        files: ['**/*.{ts,tsx}'],
        extends: [
            js.configs.recommended,
            tsPlugin.configs['flat/recommended'],
            prettierRecommended,
        ],
        languageOptions: {
            ecmaVersion: 2020,
            sourceType: 'module',
            globals: globals.browser,
        },
        plugins: {
            'react-hooks': reactHooks,
            'react-refresh': reactRefresh,
        },
        rules: {
            // not the plugin's `recommended`: since v5 it also turns on the
            // React Compiler rules
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'warn',
            'prettier/prettier': 'error',
            'react-refresh/only-export-components': [
                'warn',
                { allowConstantExport: true },
            ],
            'prefer-arrow-callback': ['error'],
            // These files are CommonJS: Vite 8 hands their default import over
            // as the whole module object, and the page crashes at run time.
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: ['@mui/icons-material/*'],
                            message:
                                "Use a named import from '@mui/icons-material'.",
                        },
                    ],
                },
            ],
            'no-unused-vars': 'off',
            '@typescript-eslint/no-unused-vars': [
                'error',
                { argsIgnorePattern: '^_' },
            ],
        },
    },
]);
