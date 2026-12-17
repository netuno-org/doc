import path from "node:path";
import { mkdir, readdir, rm, rmdir } from "node:fs/promises";

import { fixAnchors } from "./anchors";
import { addLocales } from "./config";
import discovery from "./discovery";
import { hashContent, loadHashes, saveHashes } from "./hashes";
import { copyLibrary, LIBRARY_FOLDERS } from "./library";
import { selectLanguages, type Language } from "./menu";
import translate from "./llm";
import { separateBareUrls } from "./urls";

// Files translated at the same time, shared by every selected language
const CONCURRENCY = 30;

// Ignores the hashes and translates every file again
const force = Bun.argv.includes("--force");

const projectPath = path.resolve(process.cwd(), "..");
const portugueseBasePath = path.join(projectPath, "i18n", "pt");
const portugueseDocsPath = path.join(portugueseBasePath, "docusaurus-plugin-content-docs", "current");

// Waits for a free slot, so all languages together never exceed CONCURRENCY
const waiting: (() => void)[] = [];
let running = 0;

async function limited<T>(task: () => Promise<T>): Promise<T> {
  if (running >= CONCURRENCY) {
    await new Promise<void>((resolve) => waiting.push(resolve));
  } else {
    running++;
  }

  try {
    return await task();
  } finally {
    const next = waiting.shift();

    if (next) {
      next();
    } else {
      running--;
    }
  }
}

// The category URL comes from link.slug and the sidebar translations in
// current.json from key, so they must never be translated
function restoreCategoryLink(source: string, translated: string) {
  const { key, position, link } = JSON.parse(source);
  const result = JSON.parse(translated);

  if (key !== undefined) result.key = key;
  if (position !== undefined) result.position = position;

  if (link) {
    result.link = { ...result.link, type: link.type };
    if (link.slug) result.link.slug = link.slug;
  }

  return JSON.stringify(result, null, 2) + "\n";
}

type PendingFile = {
  relativePath: string;
  key: string;
  content: string;
  hash: string;
};

type Result = {
  language: Language;
  failed: string[];
};

// Runs the whole translation of one language. Returns the files that failed.
async function translateLanguage(language: Language): Promise<Result> {
  const log = (message: string) => console.log(`[${language.code}] ${message}`);
  const warn = (message: string) => console.warn(`[${language.code}] ${message}`);

  const sourceBasePath = language.code === "en" ? portugueseDocsPath : portugueseBasePath;

  // "library" for English, "docusaurus-plugin-content-docs/current/library" for the others
  const libraryRelativePath = path.relative(sourceBasePath, path.join(portugueseDocsPath, "library"));

  const files = await discovery(
    sourceBasePath,
    [".md", ".mdx", ".json"],
    LIBRARY_FOLDERS.map((folder) => path.join(libraryRelativePath, folder)),
  );

  const destinationBasePath = language.code === "en"
    ? path.join(projectPath, "docs")
    : path.join(projectPath, "i18n", language.code);

  const librarySources = await copyLibrary(
    path.join(process.cwd(), "library"),
    language.code,
    path.join(destinationBasePath, libraryRelativePath),
  );

  for (const [folder, code] of Object.entries(librarySources)) {
    log(`library/${folder} copiada de library/${code}.`);
  }

  const hashesFilePath = path.join(process.cwd(), "hashes", `${language.code}.json`);
  const hashes = await loadHashes(hashesFilePath);

  // Removes folders left empty by a deleted translation, up to the destination
  async function removeEmptyFolders(folder: string) {
    while (folder.startsWith(destinationBasePath + path.sep)) {
      if ((await readdir(folder)).length > 0) {
        return;
      }

      await rmdir(folder);
      folder = path.dirname(folder);
    }
  }

  const pending: PendingFile[] = [];
  const sourceKeys = new Set<string>();

  for (const sourceFilePath of files) {
    const content = await Bun.file(sourceFilePath).text();
    const relativePath = path.relative(sourceBasePath, sourceFilePath);

    // Same key on Windows and Linux
    const key = relativePath.split(path.sep).join("/");
    const hash = hashContent(content);

    sourceKeys.add(key);

    const isUpToDate =
      !force &&
      hashes[key] === hash &&
      await Bun.file(path.join(destinationBasePath, relativePath)).exists();

    if (!isUpToDate) {
      pending.push({ relativePath, key, content, hash });
    }
  }

  // Source files that were renamed or deleted; their translation is deleted too
  for (const key of Object.keys(hashes)) {
    if (sourceKeys.has(key)) {
      continue;
    }

    delete hashes[key];

    const destinationFilePath = path.resolve(destinationBasePath, ...key.split("/"));

    // A key from a hand-edited table must never reach outside the destination
    if (!destinationFilePath.startsWith(destinationBasePath + path.sep)) {
      warn(`Removido da origem: ${key} (caminho fora do destino, nada foi apagado)`);
      continue;
    }

    if (!(await Bun.file(destinationFilePath).exists())) {
      warn(`Removido da origem: ${key} (a tradução já não existia)`);
      continue;
    }

    await rm(destinationFilePath);
    await removeEmptyFolders(path.dirname(destinationFilePath));

    warn(`Removido da origem: ${key} (tradução apagada)`);
  }

  log(`${pending.length} de ${files.length} ficheiros para traduzir.`);

  // Writes are chained so concurrent translations never write the file at the same time
  let saving = saveHashes(hashesFilePath, hashes);

  function queueSave() {
    saving = saving.then(() => saveHashes(hashesFilePath, hashes));
  }

  async function processFile({ relativePath, content }: PendingFile) {
    let translatedContent = await translate({
      content,
      language: language.label,
    });

    if (path.basename(relativePath) === "_category_.json") {
      translatedContent = restoreCategoryLink(content, translatedContent);
    }

    const destinationFilePath = path.join(destinationBasePath, relativePath);

    await mkdir(path.dirname(destinationFilePath), {
      recursive: true,
    });

    await Bun.write(destinationFilePath, translatedContent);

    log(`${relativePath} -> ${language.code}`);
  }

  const failed: string[] = [];

  await Promise.all(pending.map((file) => limited(async () => {
    try {
      await processFile(file);
    } catch (error) {
      failed.push(file.relativePath);
      console.error(`[${language.code}] Erro em ${file.relativePath}: ${error instanceof Error ? error.message : error}`);
      return;
    }

    hashes[file.key] = file.hash;
    queueSave();
  })));

  await saving;

  // Every page is checked, so translations made before this fix are corrected too
  for (const sourceFilePath of files.filter((file) => /\.mdx?$/.test(file))) {
    const relativePath = path.relative(sourceBasePath, sourceFilePath);
    const destination = Bun.file(path.join(destinationBasePath, relativePath));

    if (!(await destination.exists())) {
      continue;
    }

    const content = await destination.text();
    const separated = separateBareUrls(content);

    if (separated !== content) {
      await Bun.write(destination, separated);
      log(`URL separado em ${relativePath.split(path.sep).join("/")}`);
    }
  }

  // Every page is checked, a renamed heading breaks links in pages that didn't change
  const fixedAnchors = await fixAnchors({
    sourceBasePath,
    destinationBasePath,
    docsRelativePath: path.relative(sourceBasePath, portugueseDocsPath),
    files: files.map((file) => path.relative(sourceBasePath, file)),
  });

  if (fixedAnchors > 0) {
    log(`${fixedAnchors} âncora(s) corrigida(s).`);
  }

  if (failed.length > 0) {
    log(`${failed.length} ficheiro(s) falharam.`);
  } else if (pending.length === 0) {
    log("Nada para traduzir.");
  } else {
    log("Tradução concluída.");
  }

  return { language, failed };
}

const languages = selectLanguages();

// Each config file is written once, before the languages run at the same time
for (const [fileName, codes] of Object.entries(await addLocales(projectPath, languages.map(({ code }) => code)))) {
  console.log(`Idioma(s) ${codes.join(", ")} adicionado(s) a ${fileName}.`);
}

if (languages.length > 1) {
  console.log(`A traduzir ${languages.length} idiomas em paralelo: ${languages.map(({ code }) => code).join(", ")}.`);
}

const results = await Promise.allSettled(languages.map((language) => translateLanguage(language)));

const problems: string[] = [];

results.forEach((result, index) => {
  const { code } = languages[index]!;

  if (result.status === "rejected") {
    const error = result.reason;
    problems.push(`[${code}] parou: ${error instanceof Error ? error.message : error}`);
    return;
  }

  for (const file of result.value.failed) {
    problems.push(`[${code}] ${file}`);
  }
});

if (problems.length > 0) {
  console.error("\nFalharam e serão repetidos na próxima execução:");
  problems.forEach((problem) => console.error(`- ${problem}`));
  process.exitCode = 1;
} else if (languages.length > 1) {
  console.log(`\nTradução concluída: ${languages.length} idiomas.`);
}
