// Règles du score BeatHub
// - Bonne réponse : +100 points
// - Bonus de combo : +10 points × combo, quand le combo est au moins 2
// - Mauvaise réponse : −25 points
// - Temps écoulé (pas de réponse) : −25 points, comme une mauvaise réponse
// - Le combo monte de 1 à chaque bonne réponse
// - Le combo repasse à 0 à la première erreur ou au premier temps écoulé
// - Le score ne descend jamais sous 0

export interface ScoreState {
    score: number;
    combo: number;
}

export function appliquerReponse(etat: ScoreState, estCorrecte: boolean): ScoreState {
    if (estCorrecte) {
        const nouveauCombo = etat.combo + 1;
        const bonus = nouveauCombo >= 2 ? 10 * nouveauCombo : 0;
        return{score : etat.score + 100 + bonus, combo : nouveauCombo};
    } else {
        return{score : Math.max(0, etat.score - 25), combo : 0};
    }
}