import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
import { LineChart } from "react-native-chart-kit";

export default function Stats() {
    const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"];
    const data = [4500, 7000, 8000, 6500, 9000, 12000, 10000, 7500, 8000, 9500];

    const contentWidth = Dimensions.get("window").width * 0.7;

    return (
        <ScrollView style={styles.container}>
            <View style={[styles.content, { width: contentWidth }]}>
                <Text style={styles.title}>Your Steps - Last 10 Days</Text>

                <View style={styles.listContainer}>
                    {labels.map((label, index) => (
                        <View key={`${label}-${index}`} style={styles.listItem}>
                            <Text style={styles.listLabel}>{label}</Text>
                            <Text style={styles.listValue}>{data[index].toLocaleString()} steps</Text>
                        </View>
                    ))}
                </View>

                <LineChart
                    data={{
                        labels,
                        datasets: [
                            {
                                data,
                            },
                        ],
                    }}
                    width={contentWidth}
                    height={220}
                    yAxisSuffix=" steps"
                    chartConfig={{
                        backgroundColor: "#0D1117",
                        backgroundGradientFrom: "#0D1117",
                        backgroundGradientTo: "#0D1117",
                        decimalPlaces: 0,
                        color: (opacity = 1) => `rgba(88, 166, 255, ${opacity})`,
                        labelColor: (opacity = 1) => `rgba(155, 161, 166, ${opacity})`,
                        propsForDots: {
                            r: "5",
                            strokeWidth: "2",
                            stroke: "#1F6FEB",
                        },
                    }}
                    style={{
                        marginVertical: 20,
                        borderRadius: 16,
                    }}
                />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0D1117",
        padding: 20,
    },
    content: {
        alignSelf: "center",
    },
    title: {
        color: "#fff",
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
    },
    listContainer: {
        backgroundColor: "#0D1117",
        borderRadius: 12,
        borderColor: "#30363d",
        borderWidth: 1,
        overflow: "hidden",
    },
    listItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderBottomColor: "#30363d",
        borderBottomWidth: 1,
    },
    listLabel: {
        color: "#9BA1A6",
        fontSize: 16,
    },
    listValue: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});
