import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import jsEslint from "@eslint/js";
import tsEslint from "typescript-eslint";
import reactCompiler from "eslint-plugin-react-compiler"; // <--- 1. Must be imported up here

const eslintConfig = defineConfig([
  jsEslint.configs.recommended,
  ...tsEslint.configs.recommended,
  ...nextVitals,
  ...nextTs,

  {
    plugins: {
      "react-compiler": reactCompiler, 
    },
    rules: {
      "react-compiler/react-compiler": "error",
      
      "no-unused-vars": "off", 
      "@typescript-eslint/no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "@typescript-eslint/no-explicit-any": "warn",
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "prefer-const": "error",
    }
  },

  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "node_modules/**",
    "artifacts/**",      
    "cache/**",          
    "hardhat.config.ts"  
  ]),
]);

export default eslintConfig;