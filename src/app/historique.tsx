import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import type { Partie } from "../services/parties";
import { chargerParties } from "../services/parties";

export default function Historique() {
  const [parties, setParties] = useState<Partie[]>([]);

  useEffect(() => {
    async function charger() {
      const liste = await chargerParties();
      liste.sort((a, b) => b.score - a.score);
      setParties(liste);
    }

    charger();
  }, []);

  return (
    <View style={styles.page}>
      <Stack.Screen
        options={{
          title: "",
          headerTransparent: true,
          headerTintColor: "#C4B5FD",
          headerBackTitle: "Retour",
        }}
      />

      <Text style={styles.titre}>Classement</Text>

      <FlatList
        data={parties}
        keyExtractor={(partie) => partie.id}
        ListEmptyComponent={
          <Text style={styles.vide}>Aucune partie jouée pour le moment</Text>
        }
        renderItem={({ item, index }) => (
          <View style={styles.ligne}>
            <Text style={styles.rang}>{index + 1}</Text>
            <View style={styles.textes}>
              <Text style={styles.mode}>{item.mode}</Text>
              <Text style={styles.date}>
                {new Date(item.date).toLocaleDateString("fr-FR")}
              </Text>
            </View>
            <Text style={styles.score}>{item.score} pts</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#0F0A1F",
    paddingHorizontal: 20,
    paddingTop: 120,
  },
  titre: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 20,
  },
  ligne: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.08)",
    marginBottom: 10,
  },
  rang: {
    width: 40,
    color: "#C4B5FD",
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
  },
  textes: {
    flex: 1,
    marginLeft: 8,
  },
  mode: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  date: {
    color: "#C4B5FD",
    fontSize: 13,
    marginTop: 2,
  },
  score: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "900",
  },
  vide: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 16,
    textAlign: "center",
    marginTop: 40,
  },
});