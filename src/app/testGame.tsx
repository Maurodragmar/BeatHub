import { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useGame } from "../game/useGame";
import { getPlaylistById } from "../services/deezer/deezerServices";
import { sauvegarderPartie } from "../services/parties";


export default function TestGame() {
    const jeu = useGame();

    async function lancer() {
        const resultat = await getPlaylistById("1290316405");
        await jeu.demarrer(resultat[0]);
    }
    useEffect(() => {
    if (jeu.partieTerminee) {
        sauvegarderPartie(jeu.etat.score, "Rap");
    }
    }, [jeu.partieTerminee]);
    return (
        <View style={styles.container}>
            <Text style={styles.titre}>Test du jeu</Text>

            <Text>Question : {jeu.index + 1}</Text>
            <Text>Score : {jeu.etat.score}</Text>
            <Text>Combo : {jeu.etat.combo}</Text>
            <Text>Temps : {jeu.tempsRestant}</Text>

            <Pressable style={styles.bouton} onPress={() => lancer()}>
                <Text>Démarrer</Text>
            </Pressable>

            <Pressable style={styles.bouton} onPress={() => jeu.jouerExtrait()}>
                <Text>Écouter l'extrait</Text>
            </Pressable>

            <Text>Morceaux chargés : {jeu.tracks.length}</Text>
            {jeu.index < jeu.tracks.length && (
                <Text>{jeu.tracks[jeu.index].title}</Text>
            )}

            {jeu.partieTerminee && (
                <Text>Partie terminée, score final : {jeu.etat.score}</Text>
            )}

            <Pressable style={styles.bouton} onPress={() => jeu.repondre(true)}>
                <Text>Bonne réponse</Text>
            </Pressable>

            <Pressable style={styles.bouton} onPress={() => jeu.repondre(false)}>
                <Text>Mauvaise réponse</Text>
            </Pressable>

            <Pressable style={styles.bouton} onPress={() => jeu.passer()}>
                <Text>Passer</Text>
            </Pressable>
        </View>
    );
    
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        paddingTop: 60,
        gap: 12,
    },
    titre: {
        fontSize: 24,
        fontWeight: "bold",
    },
    bouton: {
        backgroundColor: "#dddddd",
        padding: 12,
        borderRadius: 10,
    },
});