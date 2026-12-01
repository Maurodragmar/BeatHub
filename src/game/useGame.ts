import { useState } from "react";
import type { Track } from "../models/Tracks";
import { appliquerReponse } from "./scoring";

export function useGame(){
    const [tracks, setTracks] = useState<Track[]>([]);
    const [index, setIndex] = useState(0);
    const [etat, setEtat] = useState({score : 0, combo : 0});

    function repondre(estCorrecte: boolean){

        setEtat(appliquerReponse(etat, estCorrecte));
        setIndex(index + 1);
    }

    function passer(){
        repondre(false);
    }
    
    
    return {tracks, index, etat, repondre, passer};
}