# translator

Automatically translates the Docusaurus documentation from its two base
languages, Portuguese and English, using the DeepSeek API.

## Requirements

- [Bun](https://bun.com) 1.4 or later
- A DeepSeek API key

## Installation

```bash
cd translator
bun install
```

Copy `.env.example` to `.env` and fill in the key:

```bash
cp .env.example .env
```

```env
DEEPSEEK_API_KEY=sk-...
```

`.env` is listed in `.gitignore` and must never be committed.

## Usage

From the project root (`doc/`):

```bash
npm run translate
```

Or from inside the `translator/` folder:

```bash
bun run translate
```

The script asks for the target languages (the prompts are in Portuguese):

```
Escolha o(s) idioma(s) de destino:

1. Spanish (Spain)
2. French
3. German
...

Vários: separados por vírgula ou espaço (2,3,5), intervalo (2-5) ou "todos".

Idioma(s):
```

Type one or more language numbers and press Enter:

| Answer | Languages |
|---|---|
| `1` | Spanish only |
| `1,2,4` or `1 2 4` | Spanish, French and Italian |
| `2-5` | from 2 to 5 |
| `1, 4-6` | numbers and ranges can be mixed |
| `todos` | every language in the list |

The selected languages are translated at the same time. Every line the script
prints starts with the language code (`[es] 11 de 128 ficheiros para
traduzir.`), followed by each translated file and `Tradução concluída.`
("Translation complete.") when that language ends. With several languages,
`Tradução concluída: N idiomas.` is printed when all of them end.

At most 30 files are translated at the same time (`CONCURRENCY`), counting
every language together, so choosing many languages doesn't send more
requests to DeepSeek at once.

If one language stops with an error (for example `Pasta da biblioteca não
encontrada`), the others keep going. The script lists what failed at the end
and exits with code 1.

Only files whose Portuguese or English source changed since the last run are translated
(see [Incremental translation](#incremental-translation)). To translate every
file again, add `--force`:

```bash
npm run translate -- --force
```

```bash
bun run translate --force
```

The script must run with `translator/` as the current directory, because the
source and destination paths are resolved relative to it. Both commands above
already take care of that.

## Source and destination

Portuguese and English are the base languages: they are written by hand and
the script never writes to them. Every other language is translated from
both.

| Language | Files |
|---|---|
| Portuguese (base) | `i18n/pt/`, written by hand |
| English (base) | `docs/`, written by hand |
| Others | translated to `i18n/<code>/` |

- `.md`, `.mdx` and `.json` files are translated.
- The list of files comes from `i18n/pt/`. For each docs page
  (`i18n/pt/docusaurus-plugin-content-docs/current/<page>`), the English page
  with the same path in `docs/<page>` is sent to the model too:
  - The Portuguese version is the one translated: the result keeps its
    structure, headings and links.
  - The English version helps the model with the meaning, technical terms and
    the translation of example names. Content that exists only in English is
    not added.
- Files that only exist in Portuguese (`code.json`, `navbar.json`,
  `footer.json`, `current.json`, ...) and pages with no English version are
  translated from Portuguese alone.
- Keep both base languages up to date: when a page changes, change it in
  `docs/` and in `i18n/pt/`. A page added only in `docs/` is not translated,
  because the list of files comes from Portuguese.
- The `library/objects` and `library/resources` folders are not translated:
  they are copied from `docs/library` (see
  [Library (objects and resources)](#library-objects-and-resources)).
- Only files whose source changed are rewritten, and they are **overwritten**
  without confirmation. Commit before running, so you can review the changes
  with `git diff`.
- English and Portuguese are not in the menu. If one is added to it, the
  script stops with `<code> é um idioma base, escrito à mão: não é traduzido.`
  before writing anything.

## Docusaurus configuration

On every run, the selected language codes are added to `i18n.locales` in
`docusaurus.config.js` and `docusaurus.config.sample.js` (in the project root),
if it isn't there yet, so the language shows up in the site's language menu.

- Only the `locales: [...]` list is changed; the rest of the file is kept.
- A missing config file is skipped with a warning (`Configuração não
  encontrada`). If a file has no `locales` list, the script stops with
  `Lista "locales" não encontrada`.
- The language is added even if some files fail to translate. Untranslated
  pages fall back to the default language content.

## Library (objects and resources)

The `library/objects` and `library/resources` pages are generated from the
Netuno API, so they are copied instead of translated. The source is the
English library the team keeps up to date:

| Language | Library pages |
|---|---|
| English | `docs/library/<folder>`: the source, never written by the script |
| Portuguese | `i18n/pt/.../library/<folder>`: kept by hand, never written by the script |
| Others | copied from `docs/library/<folder>` to `i18n/<code>/docusaurus-plugin-content-docs/current/library/<folder>` |

- To change the library, edit `docs/library` (and `i18n/pt/.../library` for
  Portuguese). The next run copies it to the other languages.
- In the other languages the destination folder is **deleted and replaced**,
  so it always matches `docs/library`. Don't edit it by hand: changes there are
  lost on the next run.
- If `docs/library/objects` or `docs/library/resources` is missing, the script
  stops with `Pasta da biblioteca não encontrada` before deleting anything.
- These files don't use the translation hashes: copying doesn't call the API.

## Incremental translation

For each language, `hashes/<code>.json` (for example `hashes/ro.json`) maps
every source file to the SHA-256 hash of its content in both base languages
(Portuguese, plus English when the page exists in `docs/`). A file is
translated only when:

- its hash differs from the one in the table (the Portuguese or the English
  file changed),
- it isn't in the table yet (new file), or
- its translated file doesn't exist.

Notes:

- Commit `hashes/<code>.json` together with the translations. Otherwise, the
  next run on another machine translates everything again.
- The first run for a language has no table, so it translates every file.
- Changing the prompt or the model in `src/llm/index.ts` doesn't change the
  hashes. Run with `--force` (or delete `hashes/<code>.json`) to translate
  everything again.
- Tables written before English became a source hold the hash of the
  Portuguese file only. When that hash still matches and the translation
  exists, the translation is kept and the hash is upgraded, so English being
  added as a source doesn't translate everything again. Run with `--force` to
  translate those pages again with both versions.
- Manual fixes to a translated file are kept until its Portuguese or English
  source changes.
- If a file fails (for example `A tradução perdeu referências protegidas`),
  the other files are still translated. The failed file isn't recorded in the
  table, so the next run retries only it. The script lists the failed files
  and exits with code 1.
- The table is saved after each file, so stopping the script with Ctrl+C
  keeps the progress made so far.
- When a source file is renamed or deleted, its entry is removed from the
  table and its translated file is **deleted** (`Removido da origem: <file>
  (tradução apagada)`). Folders left empty are deleted too. A renamed file is
  then translated under its new name.
- Only translated files listed in the table are deleted. A translated file
  whose source was removed before it was ever recorded in the table must be
  deleted by hand.

## What is and isn't translated

The translator (`src/llm/index.ts`) translates text, comments and example
names (for example `minha_aplicacao` → `my_application`), including inside
code blocks and commands.

These are never changed:

- link and image targets (`![alt](/docs/assets/image.png)`), except the
  anchor of internal links (see below)
- `src` and `href` attributes
- `import` / `require` paths in MDX
- Netuno and external library API, command and parameter names
- lines whose comment starts with `// _` (for example `// _DO_NOT_TRANSLATE`)

Before the text is sent to the model, links, images and imports are replaced
with placeholders (`%%URL_0%%`, `%%URL_1%%`, ...). The original values are
restored afterwards. If the model drops a placeholder, the file is not written
and the script fails with the error
`A tradução perdeu referências protegidas` ("The translation lost protected
references").

### Anchors

The `#anchor` part of an internal link (`/docs/page#campos-comuns` or
`#campos-comuns`) is not protected: the model translates it to match the
translated heading (`#common-fields` in English), as Docusaurus generates
anchors from heading text. External URLs (`https://...#format`) keep their
anchor, and headings with an explicit `{#anchor}` keep theirs.

When the heading is in another page, the model can't see its translation, so
some links may still point to a missing anchor. The build reports them as
`Docusaurus found broken anchors!` warnings.

Existing translations only get translated anchors after running with
`--force`, because changing the prompt doesn't change the hashes.

## After translating

1. Review the changes with `git diff`.
2. Make sure the site builds:

   ```bash
   npm run build
   ```

## Configuration

| What | Where |
|---|---|
| Available languages | `src/menu/index.ts` |
| Config files updated with the language (`CONFIG_FILES`) | `src/config/index.ts` |
| Source and destination folders | `src/index.ts` |
| Copied library folders (`LIBRARY_FOLDERS`) | `src/library/index.ts` |
| Library source | `docs/library/` |
| Number of files translated in parallel, all languages together (`CONCURRENCY`, 30) | `src/index.ts` |
| Model and prompt | `src/llm/index.ts` |
| Translation hashes | `hashes/<code>.json` |
