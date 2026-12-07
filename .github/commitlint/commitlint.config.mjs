// Rules for pull request titles, which become the squash commits of main (ADR-0009, CONTRIBUTING.md).
//
//   <type>(<area>[/<module>]): <description>
//
// Try a title locally (from .github/commitlint, after `pnpm install`):
//   echo "feat(backend/accounts): add create endpoint" | pnpm lint-title

/** Commit types listed in CONTRIBUTING.md. */
export const TYPES = ['feat', 'fix', 'test', 'refactor', 'docs', 'chore', 'perf', 'build', 'ci'];

/** Areas of the repository. */
export const AREAS = ['backend', 'frontend', 'devops', 'docs'];

/** Modules of the backend; frontend features use the same names. A new module extends this list. */
export const MODULES = ['accounts', 'auth', 'budgets', 'categories', 'dashboard', 'transactions', 'transfers'];

/** Areas that can be narrowed to a module. */
const AREAS_WITH_MODULES = ['backend', 'frontend'];

/**
 * Dependabot writes NuGet titles as "Bump X from 1 to 2" (capital B) and cannot be configured otherwise; every
 * other description starts in lower case. Its titles also name images and folders in full, e.g. "Bump
 * mcr.microsoft.com/dotnet/aspnet from 10.0.15-noble-chiseled-extra to … in /backend", so they may be longer
 * than the limit of the other titles.
 */
const DEPENDABOT_SUBJECT = /^Bump /;

/** Longest title written by hand (config-conventional's header-max-length). */
const MAX_HEADER_LENGTH = 100;

const SCOPE = new RegExp(
  `^(?:(?:${AREAS.join('|')})|(?:${AREAS_WITH_MODULES.join('|')})/(?:${MODULES.join('|')}))$`,
);

export default {
  extends: ['@commitlint/config-conventional'],
  plugins: [
    {
      rules: {
        // commitlint's scope-enum splits scopes at "/", so it cannot tell "backend/accounts" from
        // "accounts/backend": the whole scope is matched here instead.
        'scope-area-module': ({ scope }) => [
          !scope || SCOPE.test(scope),
          `scope must be an area (${AREAS.join(', ')}) or ${AREAS_WITH_MODULES.join('/')} followed by ` +
            `"/<module>" (${MODULES.join(', ')})`,
        ],
        // Replaces config-conventional's subject-case, which cannot make an exception for Dependabot.
        // Replaces config-conventional's header-max-length, which cannot make an exception for Dependabot.
        'header-max-length-by-hand': ({ header, subject }) => [
          !header || (subject != null && DEPENDABOT_SUBJECT.test(subject)) || header.length <= MAX_HEADER_LENGTH,
          `header must not be longer than ${MAX_HEADER_LENGTH} characters, current length is ${header?.length} ` +
            '(only Dependabot\'s "Bump …" may be longer)',
        ],
        'subject-lower-first': ({ subject }) => [
          !subject || DEPENDABOT_SUBJECT.test(subject) || subject[0] === subject[0].toLowerCase(),
          'description must start in lower case (only Dependabot\'s "Bump …" may start with a capital)',
        ],
      },
    },
  ],
  rules: {
    'type-enum': [2, 'always', TYPES],
    'scope-empty': [2, 'never'],
    'scope-enum': [0],
    'scope-area-module': [2, 'always'],
    'subject-case': [0],
    'subject-lower-first': [2, 'always'],
    'header-max-length': [0],
    'header-max-length-by-hand': [2, 'always'],
  },
  helpUrl: 'https://github.com/FloriiPaul09/personal-finance/blob/main/CONTRIBUTING.md#commit-messages',
};
