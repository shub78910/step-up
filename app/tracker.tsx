import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useStepTracker } from "../hooks/useStepTracker";

export default function StepTracker() {
    const { isAvailable, stepCount } = useStepTracker();
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Step Tracker</Text>

            {isAvailable === null ? (
                <Text style={styles.info}>Checking pedometer availability...</Text>
            ) : !isAvailable ? (
                <Text style={styles.error}>Pedometer not available on this device.</Text>
            ) : (
                <>
                    <Text style={styles.stepCount}>{stepCount}</Text>
                    <Text style={styles.stepLabel}>steps taken</Text>
                </>
            )}

            <View style={styles.btnContainer}>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.push("/stats")}
                >
                    <Text style={styles.buttonText}>View Stats</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.secondaryButton]}
                    onPress={() => router.replace("/")}
                >
                    <Text style={styles.buttonText}>Stop Tracking</Text>
                </TouchableOpacity>
            </View>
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
    title: {
        color: "#fff",
        fontSize: 26,
        fontWeight: "bold",
        marginBottom: 40,
    },
    info: {
        color: "#9BA1A6",
        fontSize: 16,
    },
    error: {
        color: "#F85149",
        fontSize: 16,
        marginBottom: 20,
    },
    stepCount: {
        color: "#58A6FF",
        fontSize: 64,
        fontWeight: "bold",
    },
    stepLabel: {
        color: "#9BA1A6",
        fontSize: 18,
        marginBottom: 60,
    },
    btnContainer: {
        flexDirection: "row",
        gap: 20,
    },
    button: {
        backgroundColor: "#1F6FEB",
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 12,
    },
    secondaryButton: {
        backgroundColor: "#21262D",
    },
    buttonText: {
        color: "#fff",
        fontWeight: "600",
    },
});
