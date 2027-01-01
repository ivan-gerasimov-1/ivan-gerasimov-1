# Engineering Conventions

This document describes the development conventions, code style guardrails, and architectural preferences that developers and agents should follow in this project.

## Testing

- Only important functionality must be covered by unit tests.
- Tests should validate behavior, not implementation details.

## Architecture and Module Boundaries

- Keep module boundaries aligned with bounded contexts. If logic grows into a distinct domain, move it into its own feature module instead of keeping it under an unrelated one.
- Name feature module directories as plural domain nouns by default; deviate only when singular naming is intentionally justified by the domain language.
- Use functional filenames for project-owned modules and assets instead of `index` files. Do not add barrel-style `index` modules.
- Features own their domain types, rules, state, and feature-specific UI. Keep reusable components independent of features.
- Compose independent features in pages or templates. Prefer explicit function calls and typed callbacks over global events for commands.
- Share domain facts through stable identifiers, not array positions, translated labels, or rendered markup. Keep localized domain content with its feature and shared locale utilities in `i18n`.
- Use explicit semantic attributes when a feature needs to inspect rendered elements. Do not infer component identity from styling classes.
- Keep important behavior testable without a browser. Adapt it to the DOM and storage at the feature boundary.
- Map domain data to public API fields explicitly so changes to a view do not silently change the response.

## Style Preferences

- In a module/file, prefer declaration order: types first, then constants, then the main exported function, then helper functions.
- Prefer function declarations (`function name() {}`) over function expressions (`const name = () => {}`) for named functions by default.
- Prefer simple step-by-step expressions over dense nested conditionals or ternaries.
- When handling object-shaped API responses, prefer early destructuring (`{ data, error }`) and concise domain names for locals.
- Use `let` by default for variables.
- Use `const` only for true constants.
  ```typescript
  const FOO = "bar";
  ```

## TypeScript

- Use only erasable TypeScript syntax. Avoid enums, parameter properties, runtime namespaces, and `import x = require()`.
- Mark type imports explicitly. Use `import type` for type-only imports. When importing both values and types from the same module, inline `type` specifiers are also allowed (e.g. `import { clsx, type ClassValue } from "clsx";`).
- Write the `.ts` extension in relative TypeScript imports.
- Do not use `any`.
- Do not use type assertions such as `value as T`.
- `as const` is allowed for literal narrowing and enum-like constant objects.
- Do not use non-null assertions (`value!`). Check for `null`/`undefined` and handle it, or throw.
- Do not use `@ts-ignore` or `@ts-expect-error`.
- Prefer inferred function return types.
  - Avoid explicit return type annotations unless there is a clear need (public API contract, overload, or inference issue).
- Prefer explicit domain types over `unknown`; use `unknown` only at safe boundaries.
- By default, keep shared type declarations in a neighboring `types.ts` file instead of colocating them with implementation.
  - Exception: local component/function `props`, `options`, and `params` types may stay next to the implementation.
  - Do not re-export types from implementation files; export them from `types.ts` or another dedicated type module instead.
- Class fields/methods: `public` / `private` / `protected` required.
  - Constructor declaration: no visibility modifier.
    - Exception: `private constructor` when instances are created only through a static factory (e.g. `ReviewStore.open()`).
- Declare class methods as methods, not as arrow-function properties (`private onTick = () => {}`).
  - A method passed as a callback is wrapped in an arrow where it is passed: `setTimeout(() => this.onTick(), delayMs)`.
- Declare fields created from constructor args explicitly and assign them in the constructor body. Parameter properties are not erasable syntax.

  ```ts
    // BAD
    constructor(private readonly service: IService) {}

    // GOOD
    private readonly service: IService;

    constructor(service: IService) {
      this.service = service;
    }
  ```

- Declare all other instance fields without an initializer and initialize them in the constructor.

  ```ts
    // BAD
    private readonly listeners = new Set<TListener>();

    // GOOD
    private readonly listeners: Set<TListener>;

    constructor() {
      this.listeners = new Set();
    }
  ```

### Naming Conventions

- Prefix interface names with `I`.
- Prefix type names with `T`.
- Use the `E` prefix and PascalCase only for enum-like constant objects (e.g. `EIcon`).
- Use objects with `as const` + `typeof` for union types instead of enums.

## Astro Exceptions

- Routes may use `index.astro` for file-based routing.
- Component props may use the type name `Props` without the `T` prefix.
