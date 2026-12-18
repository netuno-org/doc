export type Language = {
  code: string;
  label: string;
};

// English (docs/) and Portuguese (i18n/pt) are the base languages, written by
// hand and never translated: every language below is translated from both
const languages: Language[] = [
  // { code: "en-GB", label: "English (UK)" },
  // { code: "pt-BR", label: "Portuguese (Brazil)" },
  { code: "es", label: "Spanish (Spain)" },
  { code: "fr", label: "French" },
  { code: "de", label: "German" },
  { code: "it", label: "Italian" },
  { code: "nl", label: "Dutch" },
  { code: "pl", label: "Polish" },
  { code: "ru", label: "Russian" },
  { code: "ro", label: "Romanian" },
  { code: "ja", label: "Japanese" },
  { code: "ko", label: "Korean" },
  { code: "zh-CN", label: "Chinese" },
];

// Reads "3", "2,5,7", "2 5 7", "2-5" or "todos" into the selected languages
export function parseSelection(answer: string): Language[] {
  if (answer.trim().toLowerCase() === "todos") {
    return [...languages];
  }

  const selected = new Set<Language>();

  for (const part of answer.split(/[\s,]+/).filter(Boolean)) {
    const range = part.match(/^(\d+)-(\d+)$/);
    const [first, last] = range ? [Number(range[1]), Number(range[2])] : [Number(part), Number(part)];

    if (!Number.isInteger(first) || !Number.isInteger(last) || first > last) {
      throw new Error(`Opção inválida: ${part}`);
    }

    for (let number = first; number <= last; number++) {
      const language = languages[number - 1];

      if (!language) {
        throw new Error(`Opção inválida: ${number}`);
      }

      selected.add(language);
    }
  }

  if (selected.size === 0) {
    throw new Error("Nenhum idioma selecionado.");
  }

  return [...selected];
}

export function selectLanguages(): Language[] {
  console.log("\nEscolha o(s) idioma(s) de destino:\n");

  languages.forEach((language, index) => {
    console.log(`${index + 1}. ${language.label}`);
  });

  console.log('\nVários: separados por vírgula ou espaço (2,3,5), intervalo (2-5) ou "todos".');

  const answer = prompt("\nIdioma(s):");

  if (!answer) {
    throw new Error("Nenhum idioma selecionado.");
  }

  return parseSelection(answer);
}