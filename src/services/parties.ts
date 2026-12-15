import AsyncStorage from "@react-native-async-storage/async-storage";

const CLE = "parties";

export type Partie = {
  id: string;
  score: number;
  mode: string;
  date: string;
};

export async function chargerParties(): Promise<Partie[]> {
  const texte = await AsyncStorage.getItem(CLE);
  if (!texte) return [];
  return JSON.parse(texte);
}

export async function sauvegarderPartie(score: number, mode: string) {
  const parties = await chargerParties();
  const nouvelle = {
    id: Date.now().toString(),
    score: score,
    mode: mode,
    date: new Date().toISOString(),
  };
  await AsyncStorage.setItem(CLE, JSON.stringify([...parties, nouvelle]));
}