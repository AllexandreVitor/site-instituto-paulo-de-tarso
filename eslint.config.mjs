import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  globalIgnores([
    // Arquivos e pastas ignorados pelo Next.js
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",

    // Ferramentas auxiliares do ambiente de desenvolvimento
    ".github/modernize/.runtime/**",
  ]),
]);

export default eslintConfig;