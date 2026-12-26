import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

/** Impede que uma camada da API importe de camadas que ela não deve conhecer. */
function layer(name, forbiddenLayers, forbiddenPackages = []) {
  return {
    files: [`apps/api/src/${name}/**/*.ts`],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: forbiddenLayers.map((forbidden) => `**/${forbidden}/**`),
              message: `A camada "${name}" não pode importar desta camada. Veja apps/api/README.md.`,
            },
            ...(forbiddenPackages.length > 0
              ? [
                  {
                    group: forbiddenPackages,
                    message: `A camada "${name}" não pode depender deste pacote.`,
                  },
                ]
              : []),
          ],
        },
      ],
    },
  };
}

export default defineConfig(
  globalIgnores(['**/dist/**', '**/coverage/**']),
  {
    files: ['apps/api/**/*.ts'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
  },
  layer('domain', ['application', 'infrastructure', 'presentation', 'main'], ['express']),
  layer('application', ['infrastructure', 'presentation', 'main'], ['express']),
  layer('infrastructure', ['presentation', 'main']),
  layer('presentation', ['infrastructure', 'main']),
  prettier,
);
