import type { Playlist } from "../../models/Playlist";

export function mapDeezerPlaylist(data: any): Playlist | null {
    if (!data.id || !data.title || !data.nb_tracks) {
        return null;
    }

    const tracks = Array.isArray(data.tracks?.data)
        ? data.tracks.data.map((track: any) => ({
            id: track.id,
            title: track.title,
            artist: track.artist?.name ?? "",
            albumCover: track.album?.cover ?? "",
            previewUrl: track.preview ?? "",
        }))
        : [];

    return {
        id: data.id,
        title: data.title,
        count: data.nb_tracks,
        tracks,
    };
}