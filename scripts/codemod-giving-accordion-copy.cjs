const fs = require("node:fs");
const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;
const generate = require("@babel/generator").default;
const t = require("@babel/types");

const sourcePath = "components/DonorAdvisedFund.js";
const dataPath = "data/page-copy.json";
const ast = parser.parse(fs.readFileSync(sourcePath, "utf8"), { sourceType: "module", plugins: ["jsx"] });
const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
const existing = new Map((data.donate || []).map(item => [item.key, item]));
const keyFor = value => `giving-${value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").split("-").slice(0, 8).join("-") || "content"}`;
function add(value) {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (!normalized) return null;
  const key = keyFor(normalized);
  if (!existing.has(key)) existing.set(key, { key, label: normalized.slice(0, 80), value: normalized });
  return key;
}

const arrays = new Set(["benefits", "faqs", "legacyBenefits", "legacyMethods"]);
traverse(ast, {
  VariableDeclarator(path) {
    if (!t.isIdentifier(path.node.id) || !arrays.has(path.node.id.name)) return;
    path.get("init").traverse({ StringLiteral(p) { add(p.node.value); } });
  },
  ExportDefaultDeclaration(path) {
    const fn = path.get("declaration");
    if (!fn.isFunctionDeclaration()) return;
    fn.traverse({
      JSXAttribute(p) {
        if (!t.isJSXIdentifier(p.node.name) || p.node.name.name !== "title" || !t.isStringLiteral(p.node.value)) return;
        const value = p.node.value.value;
        add(value);
        p.node.value = t.jsxExpressionContainer(t.callExpression(t.identifier("text"), [t.stringLiteral(value)]));
      },
      JSXElement(p) {
        const meaningful = p.node.children.filter(child => !(t.isJSXText(child) && !child.value.trim()));
        if (!meaningful.length || !meaningful.every(child => t.isJSXText(child))) return;
        const value = meaningful.map(child => child.value).join(" ").replace(/\s+/g, " ").trim();
        if (!value || value.length < 2) return;
        add(value);
        p.node.children = [t.jsxExpressionContainer(t.callExpression(t.identifier("text"), [t.stringLiteral(value)]))];
      },
    });
  },
});

data.donate = [...existing.values()];
fs.writeFileSync(sourcePath, `${generate(ast, { retainLines: true, jsescOption: { minimal: true } }).code}\n`);
fs.writeFileSync(dataPath, `${JSON.stringify(data, null, 2)}\n`);
console.log("Giving accordion content migrated.");
