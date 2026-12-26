# Code style

- Use arrow functions for all functions, including components and object methods. Do not use the `function` keyword or method shorthand.
- Do not put `export default` on a separate line. Use named exports (`export const Form = () => {}`) and named imports. Config files that require a default export, such as `vite.config.ts`, use it inline (`export default defineConfig({...})`).
