import { useRouter } from "expo-router";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function Main() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button} onPress={() => router.push("/photo")}>
                    <Text style={styles.buttonText}>Photo</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={() => router.push("/profile")}>
                    <Text style={styles.buttonText}>Profile</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#080b1a",
    },
    content: {
        width: "100%",
        paddingHorizontal: 24,
        alignItems: "center",
        zIndex: 1,
    },
    buttonContainer: {
        width: "100%",
        alignItems: "center",
    },
    button: {
        backgroundColor: "rgba(255,255,255,0.18)",
        borderRadius: 12,
        width: 140,
        height: 52,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.25)",
    },
    buttonText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16,
    },
});