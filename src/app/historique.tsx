import { router } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Historique() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Historique</Text>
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