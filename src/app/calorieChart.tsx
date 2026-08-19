import { LineChart } from "react-native-gifted-charts";
import { View, Text, StyleSheet } from "react-native";

export default function CalorieChart() {
    const data = [
        { value: 500, label: "Breakfast" },
        { value: 700, label: "Lunch" },
        { value: 600, label: "Dinner" },
    ];

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Calorie Intake Chart</Text>
            <LineChart
                data={data}
                width={300}
                height={200}
                color="#2e5bff"
                thickness={3}
                isAnimated
                curved
                focusEnabled
                showStripOnFocus
                showTextOnFocus
                showDataPointOnFocus
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 12,
        backgroundColor: "#fff",
        borderRadius: 16,
    },
    title: {
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 8,
        color: "#111",
    },
});