import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Background from "../components/background";

export default function Index() {
  return (
    <View style={styles.conteneur}>
      <Background />
      <Text style={styles.titre}>BeatHub</Text>
      <Text style={styles.sousTitre}>Devine le titre. Bats ton record.</Text>
      <Pressable
        style={[styles.bouton, styles.boutonPrincipal]}
        onPress={() => router.push("./menuJouer")}
      >
        <Text style={styles.texteBouton}>Jouer</Text>
      </Pressable>
      <Pressable
        style={[styles.bouton, styles.boutonSecondaire]}
        onPress={() => router.push("./historique")}
      >
        <Text style={styles.texteBouton}>Historique</Text>
      </Pressable>

      {/* <Pressable
        style={[styles.bouton, styles.boutonSecondaire]}
        onPress={() => router.push("./testDeezer")}
      >
        <Text style={styles.texteBouton}>Test Deezer</Text>
      </Pressable>

      <Pressable
        style={[styles.bouton, styles.boutonSecondaire]}
        onPress={() => router.push("./testGame")}
      >
        <Text style={styles.texteBouton}>Test Game</Text>
      </Pressable> */}
    </View>
  );
}

const styles = StyleSheet.create({
  conteneur: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#000",
  },
  titre: {
    fontSize: 54,
    fontWeight: "900",
    color: "#fff",
    textShadowColor: "rgba(0,0,0,0.7)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 12,
  },
  sousTitre: {
    fontSize: 17,
    color: "rgba(255,255,255,0.85)",
    marginTop: 6,
    marginBottom: 48,
  },
  bouton: {
    width: "75%",
    height: 58,
    borderRadius: 29,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  boutonPrincipal: {
    backgroundColor: "#8B5CF6",
  },
  boutonSecondaire: {
    backgroundColor: "rgba(255,255,255,0.12)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
  },
  texteBouton: {
    color: "#fff",
    fontSize: 19,
    fontWeight: "800",
  },
});