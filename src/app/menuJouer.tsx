import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { extractPlaylistId } from "../services/deezer/deezerServices";

const MODES = [
  { id: "disney", nom: "Disney", image: require("../../assets/images/disney.jpeg"), couleur: "#4C1D95" },
  { id: "rap", nom: "Rap français", image: require("../../assets/images/rap.jpeg"), couleur: "#C026D3" },
  { id: "pop", nom: "Pop", image: require("../../assets/images/pop.jpeg"), couleur: "#1E3A8A" },
  { id: "rock", nom: "Rock", image: require("../../assets/images/rock.jpeg"), couleur: "#1E3A8A" },
];

export default function MenuJouer() {
  const { width } = useWindowDimensions();
  const [choix, setChoix] = useState("");
  const [playlistUrl, setPlaylistUrl] = useState("");
  const [playlistLoading, setPlaylistLoading] = useState(false);
  const [playlistError, setPlaylistError] = useState("");

  const taille = (width - 24 - 10) / 2;

  function toucherMode(id: string) {
    if (choix === id) {
      router.push({ pathname: "/jeu", params: { mode: id } });
    } else {
      setChoix(id);
    }
  }

  async function lancerPlaylist() {
    const url = playlistUrl.trim();
    if (!url || playlistLoading) {
      return;
    }

    setPlaylistLoading(true);
    setPlaylistError("");

    try {
      const playlistId = await extractPlaylistId(url);
      if (!playlistId) {
        setPlaylistError("Lien de playlist Deezer invalide.");
        return;
      }

      router.push({ pathname: "/jeu", params: { playlistId } });
    } catch {
      setPlaylistError("Impossible de vérifier ce lien Deezer.");
    } finally {
      setPlaylistLoading(false);
    }
  }

  return (
    <View style={styles.conteneur}>
      <LinearGradient
        colors={[MODES[0].couleur, MODES[1].couleur, MODES[2].couleur, MODES[3].couleur]}
        style={StyleSheet.absoluteFill}
      />
      <View style={[StyleSheet.absoluteFill, styles.voile]} />

      <Pressable onPress={() => router.back()} style={styles.retour}>
        <Text style={styles.texteRetour}>← Retour</Text>
      </Pressable>

      <Text style={styles.titre}>Choisis une Playlist</Text>

      <TextInput
        style={styles.recherche}
        value={playlistUrl}
        onChangeText={setPlaylistUrl}
        placeholder="Colle un lien de playlist Deezer"
        placeholderTextColor="rgba(255,255,255,0.5)"
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="url"
        returnKeyType="go"
        onSubmitEditing={() => void lancerPlaylist()}
      />
      <Pressable
        style={[
          styles.boutonPlaylist,
          (!playlistUrl.trim() || playlistLoading) && styles.boutonDesactive,
        ]}
        onPress={() => void lancerPlaylist()}
        disabled={!playlistUrl.trim() || playlistLoading}
      >
        {playlistLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.texteBoutonPlaylist}>Jouer avec cette playlist</Text>
        )}
      </Pressable>
      {playlistError !== "" && (
        <Text style={styles.erreurPlaylist}>{playlistError}</Text>
      )}
      <Text style={styles.ou}>Ou choisis un mode</Text>

      <ScrollView contentContainerStyle={styles.liste} keyboardShouldPersistTaps="handled">
        {MODES.map((mode) => {
          const estChoisi = choix === mode.id;
          return (
            <Pressable
              key={mode.id}
              onPress={() => toucherMode(mode.id)}
              style={[styles.carte, { width: taille, height: taille }, estChoisi && styles.carteChoisie]}
            >
              <Image source={mode.image} style={styles.image} />
              <View style={styles.bandeau}>
                <Text style={styles.nom}>{mode.nom}</Text>
                {estChoisi && <Text style={styles.indication}>Touche encore pour valider</Text>}
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  conteneur: {
    flex: 1,
    backgroundColor: "#0F0A1F",
  },
  voile: {
    backgroundColor: "rgba(15,10,31,0.45)",
  },
  retour: {
    marginTop: 60,
    marginLeft: 20,
    alignSelf: "flex-start",
  },
  texteRetour: {
    color: "#C4B5FD",
    fontSize: 17,
    fontWeight: "600",
  },
  titre: {
    fontSize: 30,
    fontWeight: "900",
    color: "#fff",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 16,
  },
  recherche: {
    marginHorizontal: 12,
    marginTop: 4,
    height: 48,
    borderRadius: 24,
    paddingHorizontal: 18,
    fontSize: 16,
    color: "#fff",
    backgroundColor: "rgba(255,255,255,0.14)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  boutonPlaylist: {
    minHeight: 46,
    marginHorizontal: 12,
    marginTop: 10,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#7C3AED",
  },
  boutonDesactive: {
    opacity: 0.55,
  },
  texteBoutonPlaylist: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
  erreurPlaylist: {
    color: "#FCA5A5",
    textAlign: "center",
    marginTop: 8,
    marginHorizontal: 16,
  },
  ou: {
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    marginTop: 16,
  },
  liste: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 24,
  },
  carte: {
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.25)",
    overflow: "hidden",
  },
  carteChoisie: {
    borderColor: "#C4B5FD",
    transform: [{ scale: 1.08 }],
    zIndex: 1,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  bandeau: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
    backgroundColor: "rgba(15,10,31,0.55)",
  },
  nom: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
  },
  indication: {
    color: "#C4B5FD",
    fontSize: 12,
    marginTop: 2,
  },
});