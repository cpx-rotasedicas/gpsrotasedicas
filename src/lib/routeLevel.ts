export type RouteLevel = "Fácil" | "Intermediário" | "Hard" | "Extremo";

export const LEVEL_OPTIONS: { value: RouteLevel; hint: string; className: string }[] = [
  { value: "Fácil", hint: "Asfalto, trechos curtos", className: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" },
  { value: "Intermediário", hint: "Estrada de terra firme, subidas", className: "bg-amber-500/15 text-amber-700 dark:text-amber-400" },
  { value: "Hard", hint: "Ripio solto, barro, trechos longos", className: "bg-orange-500/15 text-orange-700 dark:text-orange-400" },
  { value: "Extremo", hint: "Off-road técnico, remoto, sem apoio", className: "bg-destructive/15 text-destructive" },
];

/** Converte a dificuldade salva (texto livre antigo, ex.: "Iniciante") para um dos níveis padronizados. */
export function normalizeLevel(value: string | null): RouteLevel | null {
  if (!value) return null;
  const v = value.toLowerCase();
  if (v.includes("inici") || v.includes("fácil") || v.includes("facil") || v.includes("leve")) return "Fácil";
  if (v.includes("extrem") || v.includes("insan")) return "Extremo";
  if (v.includes("hard") || v.includes("difícil") || v.includes("dificil") || v.includes("pesad")) return "Hard";
  if (v.includes("inter") || v.includes("moder") || v.includes("médi") || v.includes("medi")) return "Intermediário";
  return null;
}
