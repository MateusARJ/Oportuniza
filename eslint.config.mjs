import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

const databasePackages = '^(@prisma/|@supabase/|pg$)';
const externalIo = '^(@prisma/|@supabase/|pg$|express$)';

/** Impede que uma camada da API importe de camadas que ela não deve conhecer. */
function layer(name, forbiddenLayers, forbiddenPackages) {
  return {
    files: [`apps/api/src/${name}/**/*.ts`],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: forbiddenLayers.map((forbidden) => `**/${forbidden}/**`),
              message: `A camada "${name}" não pode importar desta camada. Veja API-01 em apps/api/RULES.md.`,
            },
            {
              regex: forbiddenPackages,
              message: `A camada "${name}" não pode depender deste pacote (API-01).`,
            },
          ],
        },
      ],
    },
  };
}

export default defineConfig(
  globalIgnores(['**/dist/**', '**/coverage/**', '**/database/generated/**']),
  {
    files: ['apps/api/**/*.ts'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
  },
  layer('domain', ['application', 'infrastructure', 'presentation', 'main'], '^[^.]'),
  layer('application', ['infrastructure', 'presentation', 'main'], externalIo),
  layer('infrastructure', ['presentation', 'main'], '^express$'),
  layer('presentation', ['infrastructure', 'main'], databasePackages),
  {
    files: ['apps/api/**/*.ts'],
    rules: {
      'no-restricted-properties': [
        'error',
        ...['$queryRawUnsafe', '$executeRawUnsafe'].map((property) => ({
          property,
          message: 'Permite injeção de SQL (API-12). Use $queryRaw ou $executeRaw como template.',
        })),
      ],
    },
  },
  prettier,
);
