import { router } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Jouer() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Jouer</Text>
      <Button
        title="jouer1"
        onPress={() => router.push("./mode/mode1")}
      />
      <Button
        title="jouer2"
        onPress={() => router.push("./mode/mode2")}
      />
      <Button
        title="jouer3"
        onPress={() => router.push("./mode/mode3")}
      />
      <Button
        title="retour"
        onPress={() => router.push("/")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
});