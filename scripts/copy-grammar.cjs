const { copyFileSync, mkdirSync } = require("node:fs");
const { dirname, join } = require("node:path");

const wasm = "tree-sitter-java_orchard.wasm";
const grammar = dirname(require.resolve(`tree-sitter-java-orchard/${wasm}`));
mkdirSync("lib", { recursive: true });
copyFileSync(join(grammar, wasm), join("lib", wasm));
copyFileSync(
  join(grammar, "LICENSE"),
  join("lib", "LICENSE.tree-sitter-java-orchard"),
);
