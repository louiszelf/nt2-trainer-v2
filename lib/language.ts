export function languageName(code: string) {
  const map: Record<string, string> = {
    nl: "Nederlands",
    en: "Engels",
    de: "Duits",
    fr: "Frans",
    es: "Spaans",
  };

  return map[code] || code;
}