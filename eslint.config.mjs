import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/*
  eslint-config-next 16 exporterar färdiga flat configs. De ska spridas
  direkt här – att ladda dem via FlatCompat (det gamla eslintrc-formatet)
  får ESLint att krascha med "Converting circular structure to JSON".
*/
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
