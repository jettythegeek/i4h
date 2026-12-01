const fs = require("node:fs");
const parser = require("@babel/parser");
const traverse = require("@babel/traverse").default;

const file = "components/DonationChooser.js";
const dataFile = "data/page-copy.json";
const ast = parser.parse(fs.readFileSync(file, "utf8"), { sourceType: "module", plugins: ["jsx"] });
const targetDeclarations = new Set(["canadaPrograms", "usaPrograms", "countries"]);
const excludedProperties = new Set(["href", "paypalId", "paypalPixel"]);
const values = new Set([
  "Make a Difference", "Every Donation Matters", "Contributions from Canada or USA donors are eligible for CRA or IRS charitable contribution receipts respectively. Cumulative donations of $20.00 (CAD or USD) or more per year will receive a charitable donation receipt in February of the next year.",
  "Click Below to Donate", "Hide giving options", "Show giving options",
]);

traverse(ast, {
  VariableDeclarator(path) {
    if (!path.node.id || !targetDeclarations.has(path.node.id.name)) return;
    path.get("init").traverse({
      StringLiteral(stringPath) {
        const parent = stringPath.parentPath;
        if (parent.isObjectProperty() && parent.node.value === stringPath.node && parent.node.key?.name && excludedProperties.has(parent.node.key.name)) return;
        const value = stringPath.node.value.trim();
        if (value && !value.startsWith("http") && !value.startsWith("mailto:") && !value.startsWith("#")) values.add(value);
      },
    });
  },
});

const keyFor = value => `donation-${value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").split("-").slice(0, 8).join("-") || "content"}`;
const data = JSON.parse(fs.readFileSync(dataFile, "utf8"));
const existing = new Map((data.donate || []).map(item => [item.key, item]));
for (const value of values) {
  const key = keyFor(value);
  if (!existing.has(key)) existing.set(key, { key, label: value.slice(0, 80), value });
}
data.donate = [...existing.values()];
fs.writeFileSync(dataFile, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Donation copy fields available: ${values.size}`);
