import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";

// One self-contained file, as HACS expects (filename in hacs.json).
export default {
  input: "src/horus-card.ts",
  output: { file: "dist/horus-card.js", format: "es", sourcemap: false },
  plugins: [resolve(), typescript(), terser({ format: { comments: false } })],
};
