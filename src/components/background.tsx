import { useEffect, useRef, useState } from "react";
import { Animated, Easing, Image, StyleSheet, View, useWindowDimensions } from "react-native";

const NB_LIGNES = 6;
const VITESSE = 20;
const MIN_PAR_LIGNE = 10;
const GENRES = [0, 132, 116, 152, 113, 165];

async function chargerPochettes(): Promise<string[]> {
  const reponses = await Promise.all(
    GENRES.map((genre) =>
      fetch(`https://api.deezer.com/chart/${genre}/albums?limit=50`)
        .then((reponse) => reponse.json())
        .then((donnees) => (donnees.data ?? []).map((album: any) => album.cover_medium as string))
        .catch(() => [] as string[])
    )
  );
  return [...new Set(reponses.flat())].filter(Boolean);
}

type LigneProps = {
  pochettes: string[];
  taille: number;
  inverse: boolean;
};

function Ligne({ pochettes, taille, inverse }: LigneProps) {
  const progression = useRef(new Animated.Value(0)).current;
  const largeurLigne = pochettes.length * taille;

  useEffect(() => {
    const boucle = Animated.loop(
      Animated.timing(progression, {
        toValue: 1,
        duration: (largeurLigne / VITESSE) * 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    boucle.start();
    return () => boucle.stop();
  }, [progression, largeurLigne]);

  const decalage = progression.interpolate({
    inputRange: [0, 1],
    outputRange: inverse ? [-largeurLigne, 0] : [0, -largeurLigne],
  });

  const pochettesDoublees = [...pochettes, ...pochettes];

  return (
    <View style={{ height: taille }}>
      <Animated.View
        style={{
          flexDirection: "row",
          width: pochettesDoublees.length * taille,
          transform: [{ translateX: decalage }],
        }}
      >
        {pochettesDoublees.map((adresse, numero) => (
          <View key={numero} style={{ width: taille, height: taille, padding: 2 }}>
            <Image source={{ uri: adresse }} style={styles.pochette} />
          </View>
        ))}
      </Animated.View>
    </View>
  );
}

export default function Background() {
  const { width: largeur, height: hauteur } = useWindowDimensions();
  const [pochettes, setPochettes] = useState<string[]>([]);

  useEffect(() => {
    chargerPochettes().then(setPochettes);
  }, []);

  const taille = hauteur / NB_LIGNES;
  const parLigne = Math.max(Math.ceil(largeur / taille) + 1, MIN_PAR_LIGNE);

  const lignes =
    pochettes.length === 0
      ? []
      : Array.from({ length: NB_LIGNES }, (_, numeroLigne) =>
          Array.from(
            { length: parLigne },
            (_, position) => pochettes[(position * NB_LIGNES + numeroLigne) % pochettes.length]
          )
        );

  return (
    <View style={[StyleSheet.absoluteFill, styles.conteneur]} pointerEvents="none">
      {lignes.map((ligne, numeroLigne) => (
        <Ligne key={numeroLigne} pochettes={ligne} taille={taille} inverse={numeroLigne % 2 === 1} />
      ))}
      <View style={[StyleSheet.absoluteFill, styles.voile]} />
    </View>
  );
}

const styles = StyleSheet.create({
  conteneur: {
    overflow: "hidden",
    backgroundColor: "#000",
  },
  pochette: {
    flex: 1,
    borderRadius: 6,
  },
  voile: {
    backgroundColor: "rgba(0,0,0,0.6)",
  },
});