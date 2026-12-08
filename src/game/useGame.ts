import { useState } from "react";
import type { Track } from "../models/Track";
import { appliquerReponse } from "./scoring";
import { getRandomTracks } from "../services/deezer/deezerServices";
import type { Playlist } from "../models/Playlist";

export function useGame(){
    const [tracks, setTracks] = useState<Track[]>([]);
    const [index, setIndex] = useState(0);
    const [etat, setEtat] = useState({score : 0, combo : 0});

    const partieTerminee = ( index >= tracks.length ) && (tracks.length > 0);

    function repondre(estCorrecte: boolean){

        setEtat(appliquerReponse(etat, estCorrecte));
        setIndex(index + 1);
    }

    function passer(){
        repondre(false);
    }

    async function demarrer(playlist: Playlist) {
    const choisis = await getRandomTracks( 25 , playlist);
    setTracks(choisis);
    setIndex(0);
    setEtat({ score: 0, combo: 0 });
}
       
    return {tracks, index, etat, repondre, passer, demarrer, partieTerminee};
}