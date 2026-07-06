import { config as nestJsConfig } from "@template-ts-react-nestjs-project/eslint-config/nestjs";

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...nestJsConfig,
  {
    ignores: ["dist/**", "node_modules/**"],
  },
];