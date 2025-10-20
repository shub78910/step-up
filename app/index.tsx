import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function LandingPage() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Image
                source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/6/63/Fitness_logo_watchos.png" }}
                style={styles.logo}
                resizeMode="contain"
            />
            <Text style={styles.title}>Step Tracker</Text>
            <Text style={styles.subtitle}>
                Track your daily steps and stay motivated.
            </Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => router.push("/tracker")}
                activeOpacity={0.8}
            >
                <Text style={styles.buttonText}>Start Tracking Steps</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0D1117",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
    },
    logo: {
        width: 120,
        height: 120,
        marginBottom: 30,
    },
    title: {
        color: "#fff",
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 10,
    },
    subtitle: {
        color: "#9BA1A6",
        fontSize: 16,
        textAlign: "center",
        marginBottom: 40,
    },
    button: {
        backgroundColor: "#1F6FEB",
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 12,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});
