const fs = require("node:fs");
const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;
const generate = require("@babel/generator").default;
const t = require("@babel/types");

const sourcePath = "components/InternalPage.js";
const outputPath = "data/page-copy.json";
const source = fs.readFileSync(sourcePath, "utf8");
const ast = parser.parse(source, { sourceType: "module", plugins: ["jsx"] });
const copyByPage = {};
const counters = {};

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").split("-").slice(0, 7).join("-") || "content";
}

function addCopy(page, value) {
  const base = slugify(value);
  const counterKey = `${page}:${base}`;
  counters[counterKey] = (counters[counterKey] || 0) + 1;
  const key = counters[counterKey] === 1 ? base : `${base}-${counters[counterKey]}`;
  copyByPage[page] ||= [];
  copyByPage[page].push({ key, label: value.slice(0, 80), value });
  return key;
}

function enclosingPage(path) {
  const switchCase = path.findParent(parent => parent.isSwitchCase());
  return switchCase?.node.test && t.isStringLiteral(switchCase.node.test) ? switchCase.node.test.value : null;
}

traverse(ast, {
  JSXAttribute(path) {
    const page = enclosingPage(path);
    if (!page || !t.isJSXIdentifier(path.node.name) || !["title"].includes(path.node.name.name) || !t.isStringLiteral(path.node.value)) return;
    const value = path.node.value.value.trim();
    if (!value) return;
    const key = addCopy(page, value);
    path.node.value = t.jsxExpressionContainer(t.callExpression(t.identifier("copy"), [t.stringLiteral(key), t.stringLiteral(value)]));
  },
  JSXElement(path) {
    const page = enclosingPage(path);
    if (!page) return;
    const meaningful = path.node.children.filter(child => !(t.isJSXText(child) && !child.value.trim()));
    if (!meaningful.length || !meaningful.every(child => t.isJSXText(child))) return;
    const value = meaningful.map(child => child.value).join(" ").replace(/\s+/g, " ").trim();
    if (!value || value.length < 2) return;
    const key = addCopy(page, value);
    path.node.children = [t.jsxExpressionContainer(t.callExpression(t.identifier("copy"), [t.stringLiteral(key), t.stringLiteral(value)]))];
  },
});

fs.writeFileSync(sourcePath, `${generate(ast, { retainLines: true, jsescOption: { minimal: true } }).code}\n`);
fs.writeFileSync(outputPath, `${JSON.stringify(copyByPage, null, 2)}\n`);
console.log(`Migrated ${Object.values(copyByPage).flat().length} fixed-layout content fields.`);
