import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  {
    rules: {
      // React 18 codebase: treat React 19 Compiler & entity rules as warnings
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/immutability": "warn",
      "react-hooks/purity": "warn",
      "react-hooks/preserve-manual-memoization": "warn",
      "react-hooks/refs": "warn",
      "react/no-unescaped-entities": "warn",
    },
  },
  globalIgnores([".next/**", ".wrangler/**", "out/**", "build/**", ".open-next/**", "next-env.d.ts", "scripts/**"]),
]);
