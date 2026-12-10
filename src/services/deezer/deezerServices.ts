import { mapDeezerTrack } from "./trackMapper";
import type { Track } from "../../models/Track";
import { mapDeezerPlaylist } from "./playlistMapper";
import type { Playlist } from "../../models/Playlist";

const DEEZER_API = "https://api.deezer.com";

export async function searchTracks(query: string): Promise<Track[]> {
  const response = await fetch(`${DEEZER_API}/search?q=${encodeURIComponent(query)}`);

  if (!response.ok) {
    throw new Error("Erreur lors de la récupération des morceaux");
  }

  const data = await response.json();

  if (!Array.isArray(data.data)) {
    throw new Error("Réponse Deezer invalide");
  }

  // Transformer les données Deezer
  const tracks: Track[] = data.data.map((item: any) => mapDeezerTrack(item)).filter((track: Track | null): track is Track => track !== null);

  // Supprimer les doublons
  const uniqueTracks: Track[] = Array.from(
    new Map<number, Track>(tracks.map((track: Track) => [track.id, track])).values()
  );

  return uniqueTracks;
}


export async function extractPlaylistId(url: string): Promise<string | null> {
  try {
    if (/^\d+$/.test(url.trim())) {
      return url.trim();
    }

    // Lien Deezer classique
    const directMatch = url.match(
      /deezer\.com\/(?:[a-z]{2}\/)?playlist\/(\d+)/
    );

    if (directMatch) {
      return directMatch[1];
    }

    // Lien court de partage
    if (url.startsWith("https://link.deezer.com/")) {
      const response = await fetch(url, {
        method: "GET",
        redirect: "follow",
      });

      const finalUrl = response.url;

      const shortMatch = finalUrl.match(
        /deezer\.com\/(?:[a-z]{2}\/)?playlist\/(\d+)/
      );

      return shortMatch ? shortMatch[1] : null;
    }

    return null;
  } catch (error) {
    console.error("Erreur résolution lien Deezer :", error);
    return null;
  }
}

export async function getPlaylistById(id: string): Promise<Playlist[]> {
  const response = await fetch(`${DEEZER_API}/playlist/${id}`);

  if (!response.ok) {
    throw new Error("Erreur lors de la récupération de la playlist");
  }

  const data = await response.json();

  if (!data.id) {
    throw new Error("Playlist introuvable");
  }

  const playlist = mapDeezerPlaylist(data);

  return playlist ? [playlist] : [];
}

export async function getRandomTracks(count: number, playlist: Playlist): Promise<Track[]> {
  const shuffledTracks = [...playlist.tracks].sort(() => 0.5 - Math.random());
  return shuffledTracks.slice(0, count);
}

export async function getRandomPlaylists(genre: number): Promise<Playlist[]> {
  const response = await fetch(`${DEEZER_API}/chart/${genre}/playlists?limit=25`);
  const data = await response.json();
  const playlists: Playlist[] = data.data
    ?.map((item: any) => mapDeezerPlaylist(item))
    .filter((playlist: Playlist | null): playlist is Playlist => playlist !== null) || [];

  if (playlists.length === 0) {
    return [];
  }

  const randomIndex = Math.floor(Math.random() * playlists.length);
  return [playlists[randomIndex]];
}