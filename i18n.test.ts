import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

function loadGlobalScript<T>(fileName: string, globalKey: string): T {
  const fullPath = path.resolve(process.cwd(), fileName);
  const code = fs.readFileSync(fullPath, "utf8");
  const context = vm.createContext({
    URLSearchParams,
    console,
    setTimeout,
    clearTimeout,
    Set,
    Map,
  });
  (context as Record<string, unknown>).globalThis = context;
  vm.runInContext(code, context, { filename: fileName });
  return (context as Record<string, unknown>)[globalKey] as T;
}

interface I18nModule {
  STORAGE_KEY: string;
  SUPPORTED_LANGS: string[];
  DEFAULT_LANG: string;
  SHARED: Record<string, Record<string, unknown>>;
  normalizeLang: (v: unknown) => string | null;
  resolveInitialLang: (search?: string, stored?: string | null) => string;
  format: (template: string, vars?: Record<string, unknown>) => string;
}

const i18n = loadGlobalScript<I18nModule>("i18n.js", "AtelierI18n");
const pagesData = loadGlobalScript<Record<string, { uz: Record<string, unknown>; ru: Record<string, unknown> }>>(
  "i18n-data-pages.js",
  "AtelierPagesData"
);
const casesData = loadGlobalScript<{
  UI: { uz: Record<string, unknown>; ru: Record<string, unknown> };
  PROJECTS: Record<string, { uz: Record<string, unknown>; ru: Record<string, unknown> }>;
}>("i18n-data-cases.js", "AtelierCasesData");

function assertShapeAndNonEmpty(uzVal: unknown, ruVal: unknown, label: string): void {
  if (typeof uzVal === "string") {
    assert.equal(typeof ruVal, "string", `${label}: ru must be string`);
    if (uzVal.length > 0) {
      assert.ok((ruVal as string).trim().length > 0, `${label}: ru must be non-empty when uz is non-empty`);
    }
    return;
  }
  if (Array.isArray(uzVal)) {
    assert.ok(Array.isArray(ruVal), `${label}: ru must be array`);
    assert.equal((ruVal as unknown[]).length, uzVal.length, `${label}: array length mismatch`);
    for (let i = 0; i < uzVal.length; i++) {
      assertShapeAndNonEmpty(uzVal[i], (ruVal as unknown[])[i], `${label}[${i}]`);
    }
    return;
  }
  if (uzVal && typeof uzVal === "object") {
    assert.ok(ruVal && typeof ruVal === "object" && !Array.isArray(ruVal), `${label}: ru must be object`);
    const uzKeys = Object.keys(uzVal as Record<string, unknown>).sort();
    const ruKeys = Object.keys(ruVal as Record<string, unknown>).sort();
    assert.deepEqual(ruKeys, uzKeys, `${label}: object keys mismatch`);
    for (const k of uzKeys) {
      assertShapeAndNonEmpty(
        (uzVal as Record<string, unknown>)[k],
        (ruVal as Record<string, unknown>)[k],
        `${label}.${k}`
      );
    }
    return;
  }
  assert.equal(typeof ruVal, typeof uzVal, `${label}: type mismatch`);
}

test("defaults to Uzbek and normalizes language codes", () => {
  assert.equal(i18n.DEFAULT_LANG, "uz");
  assert.deepEqual([...i18n.SUPPORTED_LANGS], ["uz", "ru"]);
  assert.equal(i18n.STORAGE_KEY, "atelier_alden_lang");
  assert.equal(i18n.normalizeLang("uz"), "uz");
  assert.equal(i18n.normalizeLang("uz-UZ"), "uz");
  assert.equal(i18n.normalizeLang(" RU "), "ru");
  assert.equal(i18n.normalizeLang("ru-RU"), "ru");
  assert.equal(i18n.normalizeLang("en"), null);
  assert.equal(i18n.normalizeLang(null), null);
});

test("resolves initial language with query > storage > uz default", () => {
  assert.equal(i18n.resolveInitialLang("", null), "uz");
  assert.equal(i18n.resolveInitialLang("", "ru"), "ru");
  assert.equal(i18n.resolveInitialLang("?lang=ru", "uz"), "ru");
  assert.equal(i18n.resolveInitialLang("?lang=uz", "ru"), "uz");
  assert.equal(i18n.resolveInitialLang("?lang=fr", "ru"), "ru");
  assert.equal(i18n.resolveInitialLang("?lang=fr", "de"), "uz");
});

test("interpolates format placeholders safely", () => {
  assert.equal(
    i18n.format("{email} obuna qilindi", { email: "salom@example.com" }),
    "salom@example.com obuna qilindi"
  );
  assert.equal(i18n.format("{n}-rasmni ko‘rish", { n: 3 }), "3-rasmni ko‘rish");
  assert.equal(i18n.format("Missing {x} stays empty", {}), "Missing  stays empty");
});

test("SHARED dictionary has complete UZ and RU parity", () => {
  assertShapeAndNonEmpty(i18n.SHARED.uz, i18n.SHARED.ru, "SHARED");
});

test("all page datasets have complete UZ and RU parity and expected counts", () => {
  const expectedPages = ["home", "work", "materials", "practice", "about", "inquiries"];
  for (const page of expectedPages) {
    assert.ok(pagesData[page], `Missing page dataset: ${page}`);
    assertShapeAndNonEmpty(pagesData[page].uz, pagesData[page].ru, `pages.${page}`);
  }

  assert.equal((pagesData.home.uz.portfolio as unknown[]).length, 7);
  assert.equal((pagesData.work.uz.commissions as unknown[]).length, 7);
  assert.equal((pagesData.work.uz.archive as unknown[]).length, 5);
  assert.equal((pagesData.materials.uz.families as unknown[]).length, 4);
  assert.equal((pagesData.materials.uz.craftStudies as unknown[]).length, 8);
  assert.equal((pagesData.practice.uz.capabilities as unknown[]).length, 4);
  assert.equal((pagesData.practice.uz.phases as unknown[]).length, 6);
  assert.equal((pagesData.about.uz.disciplines as unknown[]).length, 4);
  assert.equal((pagesData.about.uz.talks as unknown[]).length, 3);
  assert.equal((pagesData.about.uz.photos as unknown[]).length, 9);
  assert.equal((pagesData.inquiries.uz.typologies as unknown[]).length, 4);
  assert.equal((pagesData.inquiries.uz.faqs as unknown[]).length, 4);
});

test("all 7 case study monographs have complete UZ and RU parity", () => {
  assertShapeAndNonEmpty(casesData.UI.uz, casesData.UI.ru, "cases.UI");

  const expectedSlugs = [
    "casa-miramar",
    "kissa-mori",
    "ojai-farmhouse",
    "ventura-ridge",
    "bixby-bluff",
    "vespera-salon",
    "hancock-manor",
  ];
  assert.deepEqual(Object.keys(casesData.PROJECTS).sort(), expectedSlugs.sort());

  for (const slug of expectedSlugs) {
    const entry = casesData.PROJECTS[slug];
    assertShapeAndNonEmpty(entry.uz, entry.ru, `cases.PROJECTS.${slug}`);
    assert.equal((entry.uz.gallery as unknown[]).length, 7, `${slug}: gallery count`);
    assert.equal((entry.uz.metrics as unknown[]).length, 4, `${slug}: metrics count`);
    assert.equal((entry.uz.phases as unknown[]).length, 4, `${slug}: phases count`);
    assert.equal((entry.uz.artifacts as unknown[]).length, 6, `${slug}: artifacts count`);
    assert.equal((entry.uz.specs as unknown[]).length, 5, `${slug}: specs count`);
  }
});

test("all 7 HTML pages default to lang=uz, include Cyrillic fonts, and load i18n.js", () => {
  const htmlFiles = [
    "index.html",
    "work.html",
    "materials.html",
    "practice.html",
    "about.html",
    "inquiries.html",
    "case-study.html",
  ];
  for (const file of htmlFiles) {
    const content = fs.readFileSync(path.resolve(process.cwd(), file), "utf8");
    assert.match(content, /<html\s+lang="uz">/i, `${file}: must have <html lang="uz">`);
    assert.match(content, /Cormorant\+Garamond/, `${file}: must load Cyrillic serif font`);
    assert.match(content, /Roboto\+Condensed/, `${file}: must load Cyrillic condensed sans font`);
    assert.match(content, /<script\s+src="\.\/i18n\.js"><\/script>/, `${file}: must load i18n.js`);
    if (file === "case-study.html") {
      assert.match(content, /<script\s+src="\.\/i18n-data-cases\.js"><\/script>/, `${file}: must load i18n-data-cases.js`);
    } else {
      assert.match(content, /<script\s+src="\.\/i18n-data-pages\.js"><\/script>/, `${file}: must load i18n-data-pages.js`);
    }
  }
});

test("responsive line breaks in i18n data keep separating spaces", () => {
  for (const file of ["i18n.js", "i18n-data-pages.js", "i18n-data-cases.js"]) {
    const content = fs.readFileSync(path.resolve(process.cwd(), file), "utf8");
    assert.equal(
      /(\S)<br class=\\"d\\">/.test(content),
      false,
      `${file}: every <br class="d"> must have a preceding space for mobile wrapping`
    );
    assert.equal(
      /(\S)<br>/.test(content),
      false,
      `${file}: every <br> must have a preceding space for text accessibility`
    );
  }
});

