const fs = require("node:fs");
const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;
const generate = require("@babel/generator").default;
const t = require("@babel/types");

const sourcePath = "components/InternalPage.js";
const dataPath = "data/page-copy.json";
const source = fs.readFileSync(sourcePath, "utf8");
const ast = parser.parse(source, { sourceType: "module", plugins: ["jsx"] });
const copyByPage = JSON.parse(fs.readFileSync(dataPath, "utf8"));
const functionPages = {
  GivingLadder: ["donate"],
  GoalsGrid: ["about"],
  CrisisSection: ["about"],
  ImpactStats: ["impact", "partner"],
  PartnerReasons: ["partner"],
  GivingOptions: ["donate"],
};

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").split("-").slice(0, 7).join("-") || "content";
}

function addCopy(pages, value) {
  let key = slugify(value);
  const existing = new Set(pages.flatMap(page => (copyByPage[page] || []).map(item => item.key)));
  let counter = 2;
  while (existing.has(key)) key = `${slugify(value)}-${counter++}`;
  for (const page of pages) {
    copyByPage[page] ||= [];
    copyByPage[page].push({ key, label: value.slice(0, 80), value });
  }
  return key;
}

function transformFunction(path, pages) {
  if (!path.node.params.some(param => t.isIdentifier(param, { name: "copy" }))) path.node.params.push(t.identifier("copy"));
  path.traverse({
    Function(inner) {
      if (inner.node !== path.node) inner.skip();
    },
    JSXAttribute(attrPath) {
      if (!t.isJSXIdentifier(attrPath.node.name) || attrPath.node.name.name !== "title" || !t.isStringLiteral(attrPath.node.value)) return;
      const value = attrPath.node.value.value.trim();
      if (!value) return;
      const key = addCopy(pages, value);
      attrPath.node.value = t.jsxExpressionContainer(t.callExpression(t.identifier("copy"), [t.stringLiteral(key), t.stringLiteral(value)]));
    },
    JSXElement(elementPath) {
      const meaningful = elementPath.node.children.filter(child => !(t.isJSXText(child) && !child.value.trim()));
      if (!meaningful.length || !meaningful.every(child => t.isJSXText(child))) return;
      const value = meaningful.map(child => child.value).join(" ").replace(/\s+/g, " ").trim();
      if (!value || value.length < 2) return;
      const key = addCopy(pages, value);
      elementPath.node.children = [t.jsxExpressionContainer(t.callExpression(t.identifier("copy"), [t.stringLiteral(key), t.stringLiteral(value)]))];
    },
  });
}

traverse(ast, {
  FunctionDeclaration(path) {
    const pages = path.node.id && functionPages[path.node.id.name];
    if (pages) transformFunction(path, pages);
  },
});

fs.writeFileSync(sourcePath, `${generate(ast, { retainLines: true, jsescOption: { minimal: true } }).code}\n`);
fs.writeFileSync(dataPath, `${JSON.stringify(copyByPage, null, 2)}\n`);
console.log("Migrated shared fixed-layout content.");
