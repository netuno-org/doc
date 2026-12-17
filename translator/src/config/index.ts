import path from "node:path";

// Docusaurus configs whose `i18n.locales` must list every translated language
export const CONFIG_FILES = ["docusaurus.config.js", "docusaurus.config.sample.js"];

const LOCALES_PATTERN = /(locales:\s*\[)([^\]]*)(\])/;

// Adds the language codes to `i18n.locales` in each config file that doesn't have them yet.
// Every file is written once, so it is safe to call with several languages.
// Returns the codes added to each changed file.
export async function addLocales(
  projectPath: string,
  languageCodes: string[],
): Promise<Record<string, string[]>> {
  const changed: Record<string, string[]> = {};

  for (const fileName of CONFIG_FILES) {
    const filePath = path.join(projectPath, fileName);
    const file = Bun.file(filePath);

    if (!await file.exists()) {
      console.warn(`Configuração não encontrada: ${fileName}`);
      continue;
    }

    const content = await file.text();
    const match = content.match(LOCALES_PATTERN);

    if (!match) {
      throw new Error(`Lista "locales" não encontrada em ${fileName}`);
    }

    const [, start, list, end] = match;
    const locales = [...list!.matchAll(/['"]([^'"]+)['"]/g)].map(([, code]) => code!);
    const added = languageCodes.filter((code) => !locales.includes(code));

    if (added.length === 0) {
      continue;
    }

    const newList = [...locales, ...added].map((code) => `'${code}'`).join(", ");

    await Bun.write(filePath, content.replace(LOCALES_PATTERN, `${start}${newList}${end}`));
    changed[fileName] = added;
  }

  return changed;
}
