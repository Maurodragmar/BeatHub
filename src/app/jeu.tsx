import { LinearGradient } from "expo-linear-gradient";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useGame } from "../game/useGame";
import type { Playlist } from "../models/Playlist";
import type { Track } from "../models/Track";
import {
  extractPlaylistId,
  getPlaylistById,
  getRandomPlaylists,
  searchTracks,
} from "../services/deezer/deezerServices";
import { sauvegarderPartie } from "../services/parties";

const LIEN_DISNEY = "https://link.deezer.com/s/35cjvecfbhDJ53cGTyPSl";
const GENRES: Record<string, number> = { rap: 116, pop: 132, rock: 152 };
const DUREE_EXTRAIT = 30;

export default function Jeu() {
  const { mode, playlistId } = useLocalSearchParams<{
    mode?: string;
    playlistId?: string;
  }>();
  const jeu = useGame();

  const [playlist, setPlaylist] = useState<Playlist | null>(null);
  const [erreur, setErreur] = useState("");
  const [recherche, setRecherche] = useState("");
  const [resultats, setResultats] = useState<Track[]>([]);
  const [verdict, setVerdict] = useState("");
  const [reste, setReste] = useState(DUREE_EXTRAIT);

  useEffect(() => {
    async function charger() {
      try {
        let playlists: Playlist[] = [];

        if (playlistId) {
          playlists = await getPlaylistById(playlistId);
        } else if (mode === "disney") {
          const id = await extractPlaylistId(LIEN_DISNEY);
          if (id) {
            playlists = await getPlaylistById(id);
          }
        } else if (mode && GENRES[mode]) {
          playlists = await getRandomPlaylists(GENRES[mode]);
        }

        let playlistTrouvee = playlists[0];
        if (!playlistTrouvee) {
          setErreur("Aucune playlist trouvée.");
          return;
        }

        if (playlistTrouvee.tracks.length === 0) {
          const detail = await getPlaylistById(String(playlistTrouvee.id));
          playlistTrouvee = detail[0];
        }

        const morceauxJouables = playlistTrouvee.tracks.filter(
          (morceau) => morceau.previewUrl !== ""
        );
        if (morceauxJouables.length === 0) {
          setErreur("Aucun morceau jouable dans cette playlist.");
          return;
        }

        setPlaylist({ ...playlistTrouvee, tracks: morceauxJouables });
      } catch (e) {
        setErreur("Impossible de charger la playlist.");
      }
    }

    charger();
  }, [mode, playlistId]);

  useEffect(() => {
    setRecherche("");
    setVerdict("");
    setReste(DUREE_EXTRAIT);
  }, [jeu.index]);

  useEffect(() => {
    if (jeu.tracks.length === 0 || jeu.partieTerminee) {
      return;
    }
    if (reste <= 0) {
      return;
    }
    const attente = setTimeout(() => {
      setReste(Math.max(0, reste - 0.1));
    }, 100);
    return () => clearTimeout(attente);
  }, [reste, jeu.tracks.length, jeu.partieTerminee]);

  useEffect(() => {
    if (recherche.length < 2) {
      setResultats([]);
      return;
    }
    const attente = setTimeout(async () => {
      try {
        const trouves = await searchTracks(recherche);
        setResultats(trouves);
      } catch (e) {
        setResultats([]);
      }
    }, 400);
    return () => clearTimeout(attente);
  }, [recherche]);

  useEffect(() => {
    if (jeu.partieTerminee && playlist) {
      sauvegarderPartie(jeu.etat.score, playlist.title);
    }
  }, [jeu.partieTerminee]);

  function lancerPartie() {
    if (playlist) {
      jeu.demarrer(playlist);
    }
  }

  function reecouter() {
    jeu.jouerExtrait();
    setReste(DUREE_EXTRAIT);
  }

  function choisir(choisi: Track) {
    const bonMorceau = jeu.tracks[jeu.index];
    let correct = false;

    if (choisi.id === bonMorceau.id) {
      correct = true;
    }

    const memeTitre = choisi.title.toLowerCase() === bonMorceau.title.toLowerCase();
    const memeArtiste = choisi.artist.toLowerCase() === bonMorceau.artist.toLowerCase();
    if (memeTitre && memeArtiste) {
      correct = true;
    }

    if (correct) {
      setVerdict("bon");
    } else {
      setVerdict("faux");
    }
  }

  function passer() {
    setVerdict("faux");
  }

  function suivant() {
    if (verdict === "bon") {
      jeu.repondre(true);
    } else {
      jeu.repondre(false);
    }
  }

  let couleurBarre = "#A78BFA";
  if (reste <= 5) {
    couleurBarre = "#F87171";
  }
  const largeurBarre = (reste / DUREE_EXTRAIT) * 100;

  const haut = (
    <View>
      <View style={styles.entete}>
        <Text style={styles.numero}>
          {jeu.index + 1} / {jeu.tracks.length}
        </Text>
        <Text style={styles.score}>
          {jeu.etat.score} pts - combo x{jeu.etat.combo}
        </Text>
      </View>

      <View style={styles.zoneTemps}>
        <View style={styles.rail}>
          <View
            style={{
              width: `${largeurBarre}%`,
              height: 10,
              backgroundColor: couleurBarre,
            }}
          />
        </View>
        <Text style={styles.secondes}>{Math.ceil(reste)} s</Text>
      </View>
    </View>
  );

  let contenu = <View />;

  if (erreur !== "") {
    contenu = <Text style={styles.message}>{erreur}</Text>;
  } else if (playlist === null) {
    contenu = <Text style={styles.message}>Chargement de la playlist...</Text>;
  } else if (jeu.tracks.length === 0) {
    contenu = (
      <View style={styles.centre}>
        <Text style={styles.grandTitre}>{playlist.title}</Text>
        <Pressable style={styles.bouton} onPress={lancerPartie}>
          <Text style={styles.texteBouton}>Démarrer</Text>
        </Pressable>
      </View>
    );
  } else if (jeu.partieTerminee) {
    contenu = (
      <View style={styles.centre}>
        <Text style={styles.grandTitre}>Partie terminée</Text>
        <Text style={styles.scoreFinal}>{jeu.etat.score} points</Text>
        <Pressable style={styles.bouton} onPress={lancerPartie}>
          <Text style={styles.texteBouton}>Rejouer</Text>
        </Pressable>
        <Pressable style={styles.bouton} onPress={() => router.push("/historique")}>
          <Text style={styles.texteBouton}>Classement</Text>
        </Pressable>
      </View>
    );
  } else if (verdict === "") {
    contenu = (
      <View style={styles.jeu}>
        {haut}

        <View style={styles.actions}>
          <Pressable onPress={reecouter}>
            <Text style={styles.action}>Réécouter</Text>
          </Pressable>
          <Pressable onPress={passer}>
            <Text style={styles.action}>Passer</Text>
          </Pressable>
        </View>

        <TextInput
          style={styles.champ}
          value={recherche}
          onChangeText={setRecherche}
          placeholder="Cherche le titre..."
          placeholderTextColor="rgba(255,255,255,0.4)"
          autoCorrect={false}
          autoCapitalize="none"
        />

        <FlatList
          data={resultats}
          keyExtractor={(morceau) => morceau.id.toString()}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <Pressable style={styles.resultat} onPress={() => choisir(item)}>
              <Image source={{ uri: item.albumCover }} style={styles.mini} />
              <View style={styles.textes}>
                <Text style={styles.titre}>{item.title}</Text>
                <Text style={styles.artiste}>{item.artist}</Text>
              </View>
            </Pressable>
          )}
        />
      </View>
    );
  } else {
    const bonMorceau = jeu.tracks[jeu.index];
    let texteVerdict = "Raté";
    let styleVerdict = styles.perdu;
    if (verdict === "bon") {
      texteVerdict = "Bien joué !";
      styleVerdict = styles.bravo;
    }
    let texteBouton = "Suivant";
    if (jeu.index + 1 === jeu.tracks.length) {
      texteBouton = "Voir mon score";
    }

    contenu = (
      <View style={styles.jeu}>
        {haut}

        <View style={styles.actions}>
          <Pressable onPress={reecouter}>
            <Text style={styles.action}>Réécouter</Text>
          </Pressable>
        </View>

        <View style={styles.carte}>
          <Text style={styleVerdict}>{texteVerdict}</Text>
          <Image source={{ uri: bonMorceau.albumCover }} style={styles.pochette} />
          <Text style={styles.titreReponse}>{bonMorceau.title}</Text>
          <Text style={styles.artisteReponse}>{bonMorceau.artist}</Text>
          <Pressable style={styles.bouton} onPress={suivant}>
            <Text style={styles.texteBouton}>{texteBouton}</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <LinearGradient colors={["#1E1038", "#0F0A1F", "#050309"]} style={styles.fond}>
      <Stack.Screen
        options={{
          title: "",
          headerTransparent: true,
          headerTintColor: "#C4B5FD",
          headerBackTitle: "Retour",
        }}
      />
      <KeyboardAvoidingView
        style={styles.page}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {contenu}
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  fond: {
    flex: 1,
  },
  page: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 130,
  },
  centre: {
    flex: 1,
    justifyContent: "center",
  },
  jeu: {
    flex: 1,
  },
  message: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    marginTop: 100,
  },
  grandTitre: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "800",
    textAlign: "center",
  },
  scoreFinal: {
    color: "#A78BFA",
    fontSize: 36,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 24,
    marginBottom: 24,
  },
  bouton: {
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#7C3AED",
    marginTop: 12,
  },
  texteBouton: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
  entete: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  numero: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
  },
  score: {
    color: "#DDD6FE",
    fontSize: 15,
    fontWeight: "700",
  },
  zoneTemps: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 22,
  },
  rail: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    backgroundColor: "rgba(255,255,255,0.12)",
    overflow: "hidden",
  },
  secondes: {
    width: 50,
    color: "#DDD6FE",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "right",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 18,
    marginBottom: 18,
  },
  action: {
    color: "#C4B5FD",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 18,
    marginRight: 18,
  },
  champ: {
    height: 50,
    borderRadius: 25,
    paddingHorizontal: 20,
    fontSize: 16,
    color: "#fff",
    backgroundColor: "rgba(255,255,255,0.1)",
    marginBottom: 12,
  },
  resultat: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.07)",
    marginBottom: 8,
  },
  mini: {
    width: 48,
    height: 48,
    borderRadius: 8,
  },
  textes: {
    flex: 1,
    marginLeft: 12,
  },
  titre: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  artiste: {
    color: "#C4B5FD",
    fontSize: 13,
    marginTop: 2,
  },
  carte: {
    padding: 20,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.07)",
  },
  bravo: {
    color: "#86EFAC",
    fontSize: 26,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 16,
  },
  perdu: {
    color: "#FCA5A5",
    fontSize: 26,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 16,
  },
  pochette: {
    width: 190,
    height: 190,
    borderRadius: 18,
    alignSelf: "center",
    marginBottom: 16,
  },
  titreReponse: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
  },
  artisteReponse: {
    color: "#C4B5FD",
    fontSize: 16,
    textAlign: "center",
    marginTop: 4,
    marginBottom: 10,
  },
});