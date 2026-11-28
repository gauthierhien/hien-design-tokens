// Épingle un site sur un commit du design system : package.json + pnpm-lock.yaml.
// Usage : node bump-site.mjs <dossier du site> <sha> <integrity> <version>
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [dir, sha, integrity, version] = process.argv.slice(2);
if (!dir || !/^[0-9a-f]{40}$/.test(sha ?? "") || !integrity?.startsWith("sha512-") || !version) {
  console.error("Usage : node bump-site.mjs <dir> <sha> <integrity> <version>");
  process.exit(2);
}

const pkgPath = join(dir, "package.json");
const lockPath = join(dir, "pnpm-lock.yaml");
const pkg = readFileSync(pkgPath, "utf8");
const pin = pkg.match(/"@hien\/design-tokens":\s*"github:gauthierhien\/hien-design-tokens#([0-9a-f]{40})"/);
if (!pin) {
  console.error(`${pkgPath} : @hien/design-tokens n'est pas épinglé sur un sha.`);
  process.exit(1);
}
const old = pin[1];
if (old === sha) {
  console.log("Déjà à jour.");
  process.exit(0);
}

let lock = readFileSync(lockPath, "utf8");
if (!lock.includes(old)) {
  console.error(`${lockPath} ne contient pas ${old}.`);
  process.exit(1);
}
lock = lock.split(old).join(sha);
const tarball = `https://codeload.github.com/gauthierhien/hien-design-tokens/tar.gz/${sha}`;
const esc = tarball.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const block = new RegExp(
  `(  '@hien/design-tokens@${esc}':\\n    resolution: \\{gitHosted: true, integrity: )sha512-[^,]+(, tarball: ${esc}\\}\\n    version: )[^\\n]+`,
);
if (!block.test(lock)) {
  console.error("Bloc de résolution @hien/design-tokens introuvable dans le lockfile.");
  process.exit(1);
}
lock = lock.replace(block, `$1${integrity}$2${version}`);

writeFileSync(pkgPath, pkg.split(old).join(sha));
writeFileSync(lockPath, lock);
console.log(`${old.slice(0, 7)} -> ${sha.slice(0, 7)} (v${version})`);
