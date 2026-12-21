const left = JSON.parse(process.env.LEFT_JSON ?? "{}");
const right = JSON.parse(process.env.RIGHT_JSON ?? "{}");
const keys = [...new Set([...Object.keys(left), ...Object.keys(right)])].sort();
console.log("| key | left | right |");
console.log("|---|---|---|");
for (const key of keys) {
  const a = JSON.stringify(left[key] ?? null);
  const b = JSON.stringify(right[key] ?? null);
  if (a !== b) console.log(`| ${key} | ${a} | ${b} |`);
}