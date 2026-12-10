import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import type { Playlist } from "../models/Playlist";
import {
  extractPlaylistId,
  getPlaylistById,
  getRandomPlaylists,
} from "../services/deezer/deezerServices";

const MODES = {
  disney: { playlistUrl: "https://link.deezer.com/s/35cjvecfbhDJ53cGTyPSl" },
  rap: { genre: 116 },
  pop: { genre: 132 },
  rock: { genre: 152 },
} as const;

export default function Jeu() {
  const { mode, playlistId } = useLocalSearchParams<{
    mode?: string;
    playlistId?: string;
  }>();
  const modeConfig =
    mode && mode in MODES ? MODES[mode as keyof typeof MODES] : null;
  const [nomPlaylist, setNomPlaylist] = useState("");
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    let active = true;

    async function chargerPlaylist() {
      setChargement(true);
      setErreur("");

      try {
        let playlists: Playlist[];
        if (playlistId) {
          playlists = await getPlaylistById(playlistId);
        } else if (modeConfig && "playlistUrl" in modeConfig) {
          const disneyPlaylistId = await extractPlaylistId(modeConfig.playlistUrl);
          if (!disneyPlaylistId) {
            throw new Error("Impossible de résoudre la playlist Disney.");
          }
          playlists = await getPlaylistById(disneyPlaylistId);
        } else if (modeConfig) {
          playlists = await getRandomPlaylists(modeConfig.genre);
        } else {
          playlists = [];
        }

        const playlist = playlists[0];

        if (!playlist) {
          throw new Error("Aucune playlist trouvée. Vérifie le lien ou réessaie.");
        }

        if (active) {
          setNomPlaylist(playlist.title);
        }
      } catch (error) {
        if (active) {
          setErreur(
            error instanceof Error
              ? error.message
              : "Impossible de récupérer la playlist."
          );
        }
      } finally {
        if (active) {
          setChargement(false);
        }
      }
    }

    void chargerPlaylist();

    return () => {
      active = false;
    };
  }, [mode, modeConfig, playlistId]);

  return (
    <View style={styles.conteneur}>
      <Pressable onPress={() => router.back()} style={styles.retour}>
        <Text style={styles.texteRetour}>← Retour</Text>
      </Pressable>

      {chargement ? (
        <ActivityIndicator color="#fff" size="large" />
      ) : erreur ? (
        <Text style={styles.erreur}>{erreur}</Text>
      ) : (
        <>
          <Text style={styles.nomPlaylist}>{nomPlaylist}</Text>
          <Pressable style={styles.bouton}>
            <Text style={styles.texteBouton}>Démarrer</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  conteneur: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    paddingTop: 60,
    backgroundColor: "#0F0A1F",
  },
  retour: {
    position: "absolute",
    top: 60,
    left: 20,
  },
  texteRetour: {
    color: "#C4B5FD",
    fontSize: 17,
    fontWeight: "600",
  },
  nomPlaylist: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 24,
  },
  erreur: {
    color: "#FCA5A5",
    fontSize: 16,
    textAlign: "center",
  },
  bouton: {
    minHeight: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    backgroundColor: "#7C3AED",
  },
  texteBouton: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
