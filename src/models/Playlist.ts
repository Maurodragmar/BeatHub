import { Track } from "./Track";

export interface Playlist {
    id: number;
    title: string;
    count: number;
    tracks: Track[];
}