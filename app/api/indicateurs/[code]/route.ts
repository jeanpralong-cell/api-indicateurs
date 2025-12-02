import { NextResponse } from "next/server";

// Données fixées pour l'instant : 1 seul indicateur "employabilite"
const DATA = {
  label: "Indice d'employabilite",
  values: [
    { date: "2021", value: 58 },
    { date: "2022", value: 61 },
    { date: "2023", value: 63 },
    { date: "2024", value: 66 },
  ],
};

export function GET() {
  // On ignore complètement le paramètre [code] pour l'instant
  return NextResponse.json(DATA);
}
