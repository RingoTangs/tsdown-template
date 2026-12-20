# tsdown-template

<p align="center">
  <strong>一个基于 tsdown 的精简 TypeScript 库模板。</strong>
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
  默认提供 ESM / CJS 双格式产物、类型声明生成，以及可直接使用的测试与代码质量工具链。
</p>

<p align="center">
  <a href="./README.md">English</a> | 简体中文
</p>

## 环境要求

- 开发时推荐使用 `.nvmrc` 指定的 Node.js 版本，CI 和发布流程也使用该版本。
- pnpm `10`

## 日常开发

- `pnpm i`：安装依赖
- `pnpm dev`：生成未压缩的本地开发构建，包含 source map
- `pnpm dev:watch`：源码变更时自动重新构建
- `pnpm build`：生成压缩后的生产构建，仅在生产构建中启用 publint 包规范检查和 attw TypeScript 类型解析兼容性检查（`node16` profile）
- `pnpm test`：执行一次 Vitest 测试
- `pnpm test:watch`：文件变更时重新运行相关测试
- `pnpm lint`：对仓库运行 ESLint
- `pnpm lint:fix`：应用 ESLint 自动修复
- `pnpm format`：使用 Prettier 检查格式
- `pnpm format:fix`：使用 Prettier 格式化支持的文件
- `pnpm typecheck`：使用 `tsc -b` 检查 TypeScript 项目引用
- `pnpm check`：执行 lint、格式检查、类型检查和测试
- `pnpm check:fix`：执行 lint 和 format 自动修复
- `pnpm pack:check`：预览 npm 将要打包的文件

## 使用方式

1. 在 GitHub 点击 **Use this template** 创建新仓库。
2. 在 `package.json` 中更新 `name`、`version`、`description`、`author`、`repository`、`bugs` 和 `homepage`。
3. 将 `src/` 中的示例代码替换为你的库实现。
4. 使用 `pnpm install` 安装依赖。如果使用 nvm，请在项目根目录执行以下命令。

   ```bash
   nvm install
   nvm use
   pnpm install
   ```

5. 开发时执行 `pnpm dev`。
6. 使用 `pnpm check` 校验变更，并执行 `pnpm build` 检查生产包。

## 选择运行平台

默认源码只使用 ES2020 标准库类型，不自动加载 Node.js 或 DOM 全局类型。ESM 是跨平台入口，CJS 入口供 Node.js 使用。开发工具和测试仍使用 Node.js。发布包默认不指定最低 Node.js 版本。

| 库类型  | tsdown 平台 | 构建目标 | TypeScript        | Vitest  | engines.node |
| ------- | ----------- | -------- | ----------------- | ------- | ------------ |
| 通用    | `neutral`   | `es2020` | `types: []`       | `node`  | —            |
| Node.js | `node`      | `node22` | `types: ["node"]` | `node`  | `>=22`       |
| 浏览器  | `browser`   | `es2020` | DOM               | `jsdom` | —            |
| React   | `browser`   | `es2020` | React + DOM       | `jsdom` | —            |

上表列出可选配置。以 Node.js 22 库为例，在 `tsconfig.build.json` 中启用 Node.js 类型，在 `tsdown.config.ts` 中设置平台和目标，并在 `package.json` 中声明实际支持的 `engines.node` 范围。

### 浏览器库

TypeScript 在检查测试文件时，也会检查测试导入的源码。如果源码使用了 DOM 类型，即使 Vitest 在 Node.js 中运行，也要为两个项目都启用 DOM 类型。

将以下选项合并到 `tsconfig.build.json` 的 `compilerOptions` 中。

```json
{
  "lib": ["ES2020", "DOM", "DOM.Iterable"],
  "types": []
}
```

将以下选项合并到 `tsconfig.node.json` 的 `compilerOptions` 中，保留工具和测试所需的 Node.js 类型。

```json
{
  "lib": ["ES2020", "DOM", "DOM.Iterable"],
  "types": ["node"]
}
```

### React 组件库

将两份配置的 `extends` 都设为 `@ringotangs/tsconfig/react`。该预设已配置 `jsx: "react-jsx"` 和上面列出的三个类型库。保留各自的 `compilerOptions`、`include` 和 `exclude` 设置。

将 `react` 声明为 peer dependency，并在开发依赖中安装 React 和 `@types/react`。如果直接使用 React DOM，同样配置 `react-dom` 和对应类型。

### 类型与测试环境

| 选项               | 作用                            |
| ------------------ | ------------------------------- |
| `lib`              | 选择标准库和 DOM 类型声明       |
| `types`            | 指定自动提供全局类型的包        |
| `jsx`              | 控制 TypeScript 处理 JSX 的方式 |
| `test.environment` | 指定 Vitest 的测试运行环境      |

DOM 类型声明不会在运行时创建 `window` 或 `document`。如果测试只引用 DOM 类型，可以继续使用 `node`。如果测试或导入的代码在运行时访问 DOM，可安装开发依赖 `jsdom`，并在 `vitest.config.ts` 中将 `test.environment` 设为 `jsdom`。

### 包输出

仅面向浏览器时，建议使用 ESM 单格式构建，同步调整 `exports`、`main`、`module` 和 `types`，移除 CJS 引用。

生产构建不生成 source map。仅当导入模块不会产生副作用时保留 `sideEffects: false`。如果导入时会注册插件或修改全局状态，请在发布前标明有副作用的文件或移除该字段。

## 开发约定

- `@` 指向 `src/`。例如，在测试中可用 `import { sum } from '@/index'`。
- 单元测试与源码放在一起，集成测试和跨模块测试放在 `test/`。使用 `*.test.ts` 或 `*.spec.ts` 命名。
- 为兼容 TypeScript 5，模板固定了 `@antfu/eslint-config@9.5.1`，并通过 pnpm overrides 固定 `@vitest/eslint-plugin@1.6.27`。升级前请一起核对版本要求和覆盖规则。
- CI 默认检查 `main` 分支及以它为目标的 PR。发布标签必须指向 `main` 历史中的提交。使用其他默认分支时，请同步更新两个工作流。

## 发布说明

### 手动发布

发布真实 npm 包前：

1. 删除 `package.json` 中的 `private: true`，或将其改为 `false`。
2. 更新 `name`、`version`、`description`、`author`、`repository`、`bugs` 和 `homepage`。
3. 执行 `pnpm check`，验证 lint、格式、类型和测试。
4. 执行 `pnpm build`，生成待发布的包产物。
5. 执行 `pnpm pack:check`，检查 npm 包内容。
6. 使用有权发布该包的账号完成 npm 身份认证，确认 dry-run 输出无误后执行 `npm publish`。发布预发布版本时，指定相应的 dist-tag，例如 `npm publish --tag beta`。

第 3～5 步用于发布前主动检查。`npm publish` 会通过 `prepublishOnly` 生命周期脚本自动重复执行这些检查，依次运行 `pnpm check`、`pnpm build` 和 `pnpm pack:check`。

### GitHub Actions 自动发布

推送以 `v` 开头的 Git Tag 时会触发发布工作流。去掉 `v` 后的版本必须与 `package.json` 完全一致。正式版本使用 npm dist-tag `latest`；预发布版本支持 `alpha`、`beta`、`rc`，并使用同名 dist-tag，其他预发布通道会被拒绝。

发布使用 npm Trusted Publishing / OIDC。需要在 npm 侧为包配置 Trusted Publisher，关联新项目的 GitHub 仓库和 `publish.yml` 工作流文件，并授予发布权限，详见 [npm Trusted Publishing 文档](https://docs.npmjs.com/trusted-publishers/)。新包应先完成必要的首次手动发布和 npm 侧配置，再使用此工作流；推送 Tag 不能替代这些准备工作。发布前必须移除或关闭 `private: true`。

提交并推送版本及发布配置变更后，为尚未发布的版本创建并推送 Tag：

```sh
PACKAGE_VERSION=$(node -p "require('./package.json').version")
git tag "v$PACKAGE_VERSION"
git push origin "v$PACKAGE_VERSION"
```

工作流执行 `npm publish`，会运行上述相同的 `prepublishOnly` 检查。发布任务在模板原仓库 `RingoTangs/tsdown-template` 中被禁用，在基于模板创建的新仓库中启用。

## 输出说明

构建将 ESM（`index.mjs`）、CommonJS（`index.cjs`）及对应的 TypeScript 类型声明（`index.d.mts` 和 `index.d.cts`）写入 `dist/`。包根入口的 `exports` 为 `import` 和 `require` 分别指定运行时文件及类型声明。生产构建压缩运行时文件，开发构建不压缩。运行时文件的开头包含由包名和版本号组成的 banner。

`files` 字段将 `dist/` 纳入 npm 发布包，此外还包含 npm 自动加入的包元数据、README 和 LICENSE。
