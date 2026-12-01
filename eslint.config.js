'use strict';

const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
    js.configs.recommended,
    {
        languageOptions: {
            ecmaVersion: 2018,
            sourceType: 'commonjs',
            globals: {
                ...globals.es2015,
                ...globals.node,
                ...globals.browser,
                ...globals.commonjs,
                ...globals.jquery,
                ...globals.amd,
                RED: true
            }
        },
        rules: {
            'indent': [
                'error',
                4,
                {
                    'SwitchCase': 1
                }
            ],
            'max-len': [
                'error',
                {
                    'code': 250,
                    'ignoreComments': true,
                    'ignoreTrailingComments': true,
                    'ignoreUrls': true,
                    'ignoreRegExpLiterals': true,
                    'ignoreTemplateLiterals': true
                }
            ],
            'no-eq-null': 'error',
            'eqeqeq': 'error',
            'no-else-return': 'error',
            'prefer-arrow-callback': 'error',
            'no-confusing-arrow': [
                'error',
                {
                    'allowParens': true
                }
            ],
            'arrow-parens': [
                'error',
                'as-needed'
            ],
            'no-console': 'warn',
            'no-unused-vars': [
                'error',
                {
                    'args': 'after-used',
                    'argsIgnorePattern': '^_'
                }
            ],
            'no-unused-expressions': 'warn',
            'no-useless-escape': 'warn',
            'no-constant-condition': 'off',
            'no-multiple-empty-lines': [
                'error',
                {
                    'max': 2,
                    'maxEOF': 1
                }
            ],
            'no-var': 'error',
            'object-shorthand': [
                'error',
                'always'
            ],
            'prefer-const': 'error',
            'prefer-rest-params': 'error',
            'no-useless-concat': 'error',
            'no-template-curly-in-string': 'error',
            'rest-spread-spacing': [
                'error',
                'never'
            ],
            'symbol-description': 'error',
            'array-callback-return': 'error',
            'consistent-return': 'error',
            'no-lone-blocks': 'error',
            'linebreak-style': [
                'warn',
                'unix'
            ],
            'brace-style': [
                2,
                '1tbs',
                {
                    'allowSingleLine': true
                }
            ],
            'quotes': [
                'warn',
                'single',
                {
                    'avoidEscape': true,
                    'allowTemplateLiterals': true
                }
            ],
            'semi': [
                'error',
                'always'
            ],
            'comma-dangle': [
                'error',
                {
                    'arrays': 'never',
                    'objects': 'never',
                    'imports': 'never',
                    'exports': 'never',
                    'functions': 'ignore'
                }
            ],
            'no-trailing-spaces': 'error',
            'spaced-comment': [
                'warn',
                'always',
                {
                    'line': {
                        'markers': [
                            '/',
                            '*'
                        ],
                        'exceptions': [
                            '-',
                            '+',
                            '*',
                            '#'
                        ]
                    },
                    'block': {
                        'markers': [
                            '!'
                        ],
                        'exceptions': [
                            '-',
                            '+',
                            '*',
                            '#'
                        ],
                        'balanced': true
                    }
                }
            ],
            'eol-last': [
                'error',
                'never'
            ]
        }
    }
];