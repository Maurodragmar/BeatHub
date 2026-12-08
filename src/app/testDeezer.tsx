import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    Button,
    FlatList,
    Image,
    ActivityIndicator,
    StyleSheet,
} from "react-native";

import {
    extractPlaylistId,
    getPlaylistById,
    getRandomPlaylists,
    getRandomTracks,
    searchTracks,
} from "../services/deezer/deezerServices";
import type { Track } from "../models/Track";
import type { Playlist } from "../models/Playlist";

export default function TestDeezer() {
    const [query, setQuery] = useState("Daft Punk");
    const [tracks, setTracks] = useState<Track[]>([]);
    const [playlistQuery, setPlaylistQuery] = useState("");
    const [playlists, setPlaylists] = useState<Playlist[]>([]);
    const [genreQuery, setGenreQuery] = useState("");
    const [randomPlaylists, setRandomPlaylists] = useState<Playlist[]>([]);
    const [loading, setLoading] = useState(false);
    const [playlistLoading, setPlaylistLoading] = useState(false);
    const [randomPlaylistsLoading, setRandomPlaylistsLoading] = useState(false);
    const [error, setError] = useState("");
    const [playlistError, setPlaylistError] = useState("");
    const [randomPlaylistsError, setRandomPlaylistsError] = useState("");

    async function handleSearch() {
        try {
            setLoading(true);
            setError("");

            const results = await searchTracks(query);

            setTracks(results);

        } catch (err) {
            setError("Impossible de récupérer les morceaux.");
        } finally {
            setLoading(false);
        }
    }

    async function handlePlaylistTest() {
        try {
            setPlaylistLoading(true);
            setPlaylistError("");
            setPlaylists([]);

            const playlistId = await extractPlaylistId(playlistQuery.trim());

            if (!playlistId) {
                setPlaylistError("Lien ou identifiant de playlist Deezer invalide.");
                return;
            }

            const results = await getPlaylistById(playlistId);
            const playlistsWithRandomTracks = await Promise.all(
                results.map(async (playlist) => ({
                    ...playlist,
                    tracks: await getRandomTracks(3, playlist),
                }))
            );
            setPlaylists(playlistsWithRandomTracks);
        } catch (err) {
            setPlaylistError("Impossible de récupérer la playlist.");
        } finally {
            setPlaylistLoading(false);
        }
    }

    async function handleRandomPlaylistsTest() {
        const genre = genreQuery.trim();
        setRandomPlaylistsError("");

        if (!/^\d+$/.test(genre)) {
            setRandomPlaylistsError("Saisissez un numéro de genre valide.");
            return;
        }

        try {
            setRandomPlaylistsLoading(true);
            setRandomPlaylists([]);
            const results = await getRandomPlaylists(Number(genre));
            setRandomPlaylists(results);
        } catch (err) {
            setRandomPlaylistsError(
                err instanceof Error
                    ? err.message
                    : "Impossible de récupérer les playlists."
            );
        } finally {
            setRandomPlaylistsLoading(false);
        }
    }

    return (
        <FlatList
            style={styles.container}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            data={tracks}
            keyExtractor={(item) => item.id.toString()}
            ListHeaderComponent={
                <>
                    <Text style={styles.title}>Test API Deezer</Text>

                    <TextInput
                        style={styles.input}
                        value={query}
                        onChangeText={setQuery}
                        placeholder="Rechercher un artiste..."
                    />

                    <Button title="Rechercher" onPress={handleSearch} />

                    <Text style={styles.sectionTitle}>Test des playlists</Text>

                    <TextInput
                        style={styles.input}
                        value={playlistQuery}
                        onChangeText={setPlaylistQuery}
                        placeholder="Lien ou identifiant de playlist Deezer"
                        autoCapitalize="none"
                        autoCorrect={false}
                    />

                    <Button title="Tester la playlist" onPress={handlePlaylistTest} />

                    {playlistLoading && <ActivityIndicator size="large" />}

                    {playlistError !== "" && (
                        <Text style={styles.error}>{playlistError}</Text>
                    )}

                    {playlists.map((playlist) => (
                        <View key={playlist.id} style={styles.playlist}>
                            <Text style={styles.trackTitle}>{playlist.title}</Text>
                            <Text>{playlist.count} morceaux</Text>
                            {playlist.tracks.slice(0, 3).map((track) => (
                                <View key={track.id} style={styles.playlistTrack}>
                                    <Image
                                        source={{ uri: track.albumCover }}
                                        style={styles.playlistTrackImage}
                                    />
                                    <View style={styles.playlistTrackInfo}>
                                        <Text style={styles.trackTitle}>{track.title}</Text>
                                        <Text>{track.artist}</Text>
                                    </View>
                                </View>
                            ))}
                        </View>
                    ))}

                    <Text style={styles.sectionTitle}>Test des playlists par genre</Text>

                    <TextInput
                        style={styles.input}
                        value={genreQuery}
                        onChangeText={setGenreQuery}
                        placeholder="Numéro du genre"
                        keyboardType="number-pad"
                    />

                    <Button
                        title="Tester getRandomPlaylists"
                        onPress={handleRandomPlaylistsTest}
                    />

                    {randomPlaylistsLoading && <ActivityIndicator size="large" />}

                    {randomPlaylistsError !== "" && (
                        <Text style={styles.error}>{randomPlaylistsError}</Text>
                    )}

                    {randomPlaylists.length > 0 && (
                        <Text style={styles.count}>
                            {randomPlaylists.length} playlists retournées
                        </Text>
                    )}

                    {randomPlaylists.map((playlist) => (
                        <View key={playlist.id} style={styles.playlist}>
                            <Text style={styles.trackTitle}>{playlist.title}</Text>
                            <Text>ID : {playlist.id}</Text>
                            <Text>
                                {playlist.count} morceaux ({playlist.tracks.length} chargés)
                            </Text>
                        </View>
                    ))}

                    {loading && <ActivityIndicator size="large" />}

                    {error !== "" && <Text style={styles.error}>{error}</Text>}

                    <Text style={styles.count}>
                        {tracks.length} morceaux récupérés
                    </Text>
                </>
            }
            renderItem={({ item }) => (
                <View style={styles.track}>
                    <Image
                        source={{ uri: item.albumCover }}
                        style={styles.image}
                    />

                    <View>
                        <Text style={styles.trackTitle}>{item.title}</Text>
                        <Text>{item.artist}</Text>
                        <Text style={styles.preview}>
                            Préécoute : {item.previewUrl ? "OK" : "Indisponible"}
                        </Text>
                    </View>
                </View>
            )}
        />
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: 20,
        paddingTop: 60,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
    },
    input: {
        borderWidth: 1,
        borderColor: "#999",
        padding: 12,
        marginBottom: 10,
        borderRadius: 8,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 25,
        marginBottom: 10,
    },
    playlist: {
        marginTop: 15,
        padding: 12,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
    },
    playlistTrack: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 10,
        gap: 10,
    },
    playlistTrackImage: {
        width: 50,
        height: 50,
        borderRadius: 6,
    },
    playlistTrackInfo: {
        flex: 1,
    },
    count: {
        marginVertical: 15,
        fontWeight: "bold",
    },
    track: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 15,
        gap: 12,
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 6,
    },
    trackTitle: {
        fontWeight: "bold",
    },
    preview: {
        color: "green",
        fontSize: 12,
    },
    error: {
        color: "red",
        marginTop: 10,
    },
});
