# Lint rules that are off

Measured with `bun lint` 1.5.0, type-aware, on 2026-12-23. The rules below are off in `.oxlintrc.json`, or off because no enabled category includes them.
Turn a rule on again when its hits reach zero.

## Off everywhere

| Rule                                         | Hits | Reason                                                                    |
| -------------------------------------------- | ---: | ------------------------------------------------------------------------- |
| `typescript/prefer-readonly-parameter-types` |  190 | Three.js, DOM and React types are mutable.                                |
| `max-params` (3)                             |   26 | The orbit geometry writers take positional numbers on hot paths.          |
| `typescript/promise-function-async`          |   22 | Playwright helpers return the promise they receive.                       |
| `max-lines-per-function`                     |    8 | Scene setup and large JSX sections.                                       |
| `typescript/prefer-destructuring`            |    6 | Style preference.                                                         |
| `typescript/strict-boolean-expressions`      |    4 | Off in the fleet standard.                                                |
| `unicorn/no-useless-undefined`               |    4 | `consistent-return` requires the explicit `return undefined` in effects.  |
| `require-await`, `typescript/require-await`  |    2 | Next.js types `headers` and `rewrites` as promise-returning.              |
| `react/react-in-jsx-scope`                   |    - | The JSX runtime needs no import.                                          |
| `unicorn/prefer-number-coercion`             |    1 | Wrong fix: `Number('24px')` is `NaN`, `parseFloat` reads the pixel value. |

## Off for some paths

| Rule                               | Path                                       | Hits | Reason                                                  |
| ---------------------------------- | ------------------------------------------ | ---: | ------------------------------------------------------- |
| `max-lines` (300)                  | `src/orbit/util/start-orbit-scene.util.ts` |    1 | Known debt: split the scene.                            |
| `import/max-dependencies`          | `src/orbit/util/start-orbit-scene.util.ts` |    1 | Known debt: split the scene.                            |
| `typescript/no-non-null-assertion` | `test/**/*.ts`                             |    4 | `evaluate` callbacks query elements the page must have. |
| `no-await-in-loop`                 | `test/**/*.ts`                             |    - | Browser steps run in order.                             |
| `nextjs/no-html-link-for-pages`    | `site-header`, `lost-section`              |    - | Existing plain links to `/` and its sections.           |
| `import/no-default-export`         | `src/app/**`, `*.config.*`                 |    - | The framework or tool requires a default export.        |

## Not adopted from the fleet standard

The `architecture/*` plugin (needs the module layout and a vendored plugin) and
`eslint-plugin-react-you-might-not-need-an-effect` (needs a new dependency).
