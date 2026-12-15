import { setAudioModeAsync, useAudioPlayer } from "expo-audio";
import { useEffect, useState } from "react";
import type { Playlist } from "../models/Playlist";
import type { Track } from "../models/Track";
import { getRandomTracks } from "../services/deezer/deezerServices";
import { appliquerReponse } from "./scoring";

const DUREE_QUESTION = 3600;

export function useGame() {
    const [tracks, setTracks] = useState<Track[]>([]);
    const [index, setIndex] = useState(0);
    const [etat, setEtat] = useState({ score: 0, combo: 0 });
    const [tempsRestant, setTempsRestant] = useState(DUREE_QUESTION);

    const player = useAudioPlayer(null);

    const partieTerminee = (index >= tracks.length) && (tracks.length > 0);

    useEffect(() => {
        if (tracks.length === 0 || partieTerminee) return;
        if (tempsRestant === 0) {
            passer();
            return;
        }
        const attente = setTimeout(() => setTempsRestant(tempsRestant - 1), 1000);
        return () => clearTimeout(attente);
    }, [tempsRestant, tracks.length, partieTerminee]);

    useEffect(() => {
        if (tracks.length === 0 || partieTerminee) return;
        jouerExtrait();
    }, [tracks, index]);

    function repondre(estCorrecte: boolean) {

        setEtat(appliquerReponse(etat, estCorrecte));
        setIndex(index + 1);
        setTempsRestant(DUREE_QUESTION);
        player.pause();
    }

    function passer() {
        repondre(false);
    }

    function verifier(choisi: Track) {
        const morceau = tracks[index];
        if (morceau) repondre(choisi.id === morceau.id);
    }

    function jouerExtrait() {
    const morceau = tracks[index];
    if (!morceau) return;
    player.replace({ uri: morceau.previewUrl });
    player.play();
    let essais = 0;
    const verification = setInterval(() => {
        essais++;
        if (player.playing || essais > 8) {
            clearInterval(verification);
            return;
        }
        player.play();
    }, 400);
    }

    async function demarrer(playlist: Playlist) {
        await setAudioModeAsync({ playsInSilentMode: true });
        const choisis = await getRandomTracks(25, playlist);
        setTracks(choisis);
        setIndex(0);
        setEtat({ score: 0, combo: 0 });
        setTempsRestant(DUREE_QUESTION);
    }

    return { tracks, index, etat, repondre, passer, demarrer, partieTerminee, jouerExtrait, tempsRestant,verifier };
}