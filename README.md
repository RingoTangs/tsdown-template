# tsdown-template

<p align="center">
  <strong>A minimal TypeScript library template powered by tsdown.</strong>
</p>

<p align="center">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white">
  <img alt="pnpm" src="https://img.shields.io/badge/pnpm-10-F69220?logo=pnpm&logoColor=white">
  <img alt="tsdown" src="https://img.shields.io/badge/tsdown-0.23-0F172A?logo=vite&logoColor=white">
  <img alt="Vitest" src="https://img.shields.io/badge/Vitest-5-6E9F18?logo=vitest&logoColor=white">
  <img alt="ESLint" src="https://img.shields.io/badge/ESLint-10-4B32C3?logo=eslint&logoColor=white">
  <img alt="Prettier" src="https://img.shields.io/badge/Prettier-3-F7B93E?logo=prettier&logoColor=1A2B34">
</p>

<p align="center">
  Build TypeScript libraries with dual ESM/CJS output, typed declarations, and a ready-to-use quality toolchain.
</p>

<p align="center">
  English | <a href="./README.zh-CN.md">简体中文</a>
</p>

## Requirements

- For development, we recommend the Node.js version in `.nvmrc`. CI and release workflows use this version.
- pnpm `10`

## Development

- `pnpm i` installs dependencies
- `pnpm dev` creates an unminified local development build with source maps
- `pnpm dev:watch` rebuilds on source changes
- `pnpm build` creates a minified production build, with publint package checks and attw TypeScript type resolution compatibility checks (`node16` profile) enabled only in production
- `pnpm test` runs the Vitest suite once
- `pnpm test:watch` reruns affected tests on changes
- `pnpm lint` runs ESLint over the repository
- `pnpm lint:fix` applies safe ESLint fixes
- `pnpm format` checks formatting with Prettier
- `pnpm format:fix` formats supported files with Prettier
- `pnpm typecheck` runs TypeScript project references with `tsc -b`
- `pnpm check` runs lint, format check, typecheck, and tests
- `pnpm check:fix` runs lint and format fixes
- `pnpm pack:check` previews the files npm will package

## Usage

1. Select **Use this template** on GitHub to create a new repository.
2. Update these fields in `package.json` — `name`, `version`, `description`, `author`, `repository`, `bugs`, `homepage`.
3. Replace the example code in `src/` with your library implementation.
4. Install dependencies with `pnpm install`. If you use nvm, run the following commands from the project root.

   ```bash
   nvm install
   nvm use
   pnpm install
   ```

5. Run `pnpm dev` during development.
6. Verify changes with `pnpm check` and run `pnpm build` to check the production package.

## Choosing a runtime

Library source uses ES2020 standard library types without ambient Node.js or DOM globals. Use ESM across platforms and CJS for Node.js. Development tools and tests run on Node.js. The package declares no minimum Node.js version by default.

| Library   | tsdown platform | Target   | TypeScript        | Vitest  | engines.node |
| --------- | --------------- | -------- | ----------------- | ------- | ------------ |
| Universal | `neutral`       | `es2020` | `types: []`       | `node`  | —            |
| Node.js   | `node`          | `node22` | `types: ["node"]` | `node`  | `>=22`       |
| Browser   | `browser`       | `es2020` | DOM               | `jsdom` | —            |
| React     | `browser`       | `es2020` | React + DOM       | `jsdom` | —            |

These are example configurations. For a Node.js 22 library, enable Node.js types in `tsconfig.build.json`, set the platform and target in `tsdown.config.ts`, and declare the supported `engines.node` range in `package.json`.

### Browser libraries

TypeScript checks imported source files as part of the test project. If those files use DOM types, enable them in both projects even when Vitest runs in Node.js.

Merge these options into `compilerOptions` in `tsconfig.build.json`.

```json
{
  "lib": ["ES2020", "DOM", "DOM.Iterable"],
  "types": []
}
```

In `tsconfig.node.json`, merge the following into `compilerOptions` to retain Node.js types for tooling and tests.

```json
{
  "lib": ["ES2020", "DOM", "DOM.Iterable"],
  "types": ["node"]
}
```

### React components

In both files, set `extends` to `@ringotangs/tsconfig/react`. The preset provides `jsx: "react-jsx"` and the three libraries above. Keep each file’s existing `compilerOptions`, `include`, and `exclude` settings.

Declare `react` as a peer dependency and install React and `@types/react` for development. Do the same for `react-dom` and its types if used directly.

### Types and test environments

| Option             | Purpose                                                     |
| ------------------ | ----------------------------------------------------------- |
| `lib`              | Selects standard library and DOM declarations               |
| `types`            | Selects packages that automatically contribute global types |
| `jsx`              | Controls how TypeScript handles JSX                         |
| `test.environment` | Selects the runtime for Vitest tests                        |

DOM declarations do not create `window` or `document` at runtime. Keep `node` for tests that only reference DOM types. If tests or imported code access the DOM at runtime, install `jsdom` as a dev dependency and set `test.environment` to `jsdom` in `vitest.config.ts`.

### Package output

For browser-only libraries, prefer ESM-only output. Update `exports`, `main`, `module`, and `types` to match and remove CJS references.

Production builds omit source maps. Keep `sideEffects: false` only if importing modules has no side effects. If imports register plugins or modify global state, list the affected files or remove the field before publishing.

## Development conventions

- `@` resolves to `src/`. For example, tests can use `import { sum } from '@/index'`.
- Keep unit tests alongside source files and integration or cross-module tests in `test/`. Use `*.test.ts` or `*.spec.ts`.
- For TypeScript 5 compatibility, the template pins `@antfu/eslint-config@9.5.1` and uses a pnpm override for `@vitest/eslint-plugin@1.6.27`. Review both version requirements and the override when upgrading.
- CI checks pushes and pull requests targeting `main`. Release tags must point to commits in the history of `main`. Update both workflows if you use another default branch.

## Publishing

### Manual publishing

Before publishing a real npm package:

1. Remove `private: true` from `package.json` or set it to `false`.
2. Update `name`, `version`, `description`, `author`, `repository`, `bugs`, and `homepage`.
3. Run `pnpm check` to verify linting, formatting, types, and tests.
4. Run `pnpm build` to create the package artifacts.
5. Run `pnpm pack:check` to inspect the package contents.
6. Authenticate with npm using an account with permission to publish the package, then run `npm publish` when the dry-run output looks correct. For a prerelease, specify the appropriate dist-tag, such as `npm publish --tag beta`.

Steps 3–5 provide an explicit preflight check. `npm publish` automatically repeats them through the `prepublishOnly` lifecycle script, running `pnpm check`, `pnpm build`, and `pnpm pack:check` in that order.

### GitHub Actions publishing

The publish workflow runs when a Git Tag starting with `v` is pushed. The version after `v` must exactly match `package.json`. Stable versions use the `latest` npm dist-tag; prereleases support `alpha`, `beta`, and `rc`, using the matching dist-tag. Other prerelease channels are rejected.

Publishing uses npm Trusted Publishing / OIDC. Configure a Trusted Publisher for your package on npm, linking the new GitHub repository and the `publish.yml` workflow file, with permission to publish. See the [npm Trusted Publishing documentation](https://docs.npmjs.com/trusted-publishers/). For a new package, complete any required initial manual publication and npm setup before using this workflow; pushing a Tag does not replace that setup. Remove or disable `private: true` before publishing.

After committing and pushing the version and publishing configuration changes, create and push a Tag for an unpublished version:

```sh
PACKAGE_VERSION=$(node -p "require('./package.json').version")
git tag "v$PACKAGE_VERSION"
git push origin "v$PACKAGE_VERSION"
```

The workflow runs `npm publish`, which executes the same `prepublishOnly` checks described above. Its publish job is disabled for the original `RingoTangs/tsdown-template` repository and enabled for repositories created from the template.

## Output

Builds write ESM (`index.mjs`), CommonJS (`index.cjs`), and corresponding TypeScript declarations (`index.d.mts` and `index.d.cts`) to `dist/`. The root package `exports` maps `import` and `require` to their runtime files and declarations. Production builds minify runtime files; development builds leave them unminified. Runtime files start with a banner containing the package name and version.

The `files` field includes `dist/` in the npm package, along with npm's automatically included package metadata, README, and LICENSE.
