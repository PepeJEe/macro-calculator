import { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import { userProfile, calculateBMR } from "./calculateMacros";

export default function Profile() {
    const [weight, setWeight] = useState("");
    const [height, setHeight] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState<"male" | "female" | "">("");
    const [goal, setGoal] = useState<"cut" | "maintain" | "bulk" | "">("");
    const [activity, setActivity] = useState<"low" | "light" | "moderate" | "active" | "veryActive" | "">("");


    const handleSubmit = () => {
        if (!weight || !height || !age || !gender || !goal || !activity) {
            alert("Please fill in all fields.");
            return;
        }
        const profile: userProfile = {
            weight: Number(weight),
            height: Number(height),
            age: Number(age),
            gender: gender,
            goal: goal,
            activity: activity
        };

        console.log("User Profile Data:", profile);

        const bmi = calculateBMR(profile);
        console.log("Calculated BMR:", bmi);
    }

    return (

        <View style={styles.container}>

            //Weight
            <Text style={styles.label}>Weight (kg):</Text>
            <TextInput
                style={styles.input}
                placeholder="-"
                placeholderTextColor="#9fb3f5"
                keyboardType="numeric"
                value={weight}
                onChangeText={setWeight}
            />

            //Height
            <Text style={styles.label}>Height (cm):</Text>
            <TextInput
                style={styles.input}
                placeholder="-"
                placeholderTextColor="#9fb3f5"
                keyboardType="numeric"
                value={height}
                onChangeText={setHeight}
            />

            //Height
            <Text style={styles.label}>Age:</Text>
            <TextInput
                style={styles.input}
                placeholder="-"
                placeholderTextColor="#9fb3f5"
                keyboardType="numeric"
                value={age}
                onChangeText={setAge}
            />

            //Activity
            <Text style={styles.label}>Activity Level:</Text>
            <View style={styles.buttonRow}>
                <TouchableOpacity
                    style={[styles.optionButton, activity === "low" && styles.optionButtonActive]}
                    onPress={() => setActivity("low")}
                >
                    <Text style={styles.buttonText}>Low</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.optionButton, activity === "light" && styles.optionButtonActive]}
                    onPress={() => setActivity("light")}
                >
                    <Text style={styles.buttonText}>Light</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.optionButton, activity === "moderate" && styles.optionButtonActive]}
                    onPress={() => setActivity("moderate")}
                >
                    <Text style={styles.buttonText}>Moderate</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.optionButton, activity === "active" && styles.optionButtonActive]}
                    onPress={() => setActivity("active")}
                >
                    <Text style={styles.buttonText}>Active</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.optionButton, activity === "veryActive" && styles.optionButtonActive]}
                    onPress={() => setActivity("veryActive")}
                >
                    <Text style={styles.buttonText}>Very Active</Text>
                </TouchableOpacity>
            </View>

            //Goal
            <Text style={styles.label}>Goal:</Text>
            <View style={styles.buttonRow}>
                <TouchableOpacity
                    style={[styles.optionButton, goal === "cut" && styles.optionButtonActive]}
                    onPress={() => setGoal("cut")}
                >
                    <Text style={styles.buttonText}>Cut</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.optionButton, goal === "maintain" && styles.optionButtonActive]}
                    onPress={() => setGoal("maintain")}
                >
                    <Text style={styles.buttonText}>Maintain</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.optionButton, goal === "bulk" && styles.optionButtonActive]}
                    onPress={() => setGoal("bulk")}
                >
                    <Text style={styles.buttonText}>Bulk</Text>
                </TouchableOpacity>
            </View>


            //Gender
            <Text style={styles.label}>Gender:</Text>
            <View style={styles.buttonRow}>
                <TouchableOpacity
                    style={[styles.optionButton, gender === "male" && styles.optionButtonActive]}
                    onPress={() => setGender("male")}
                >
                    <Text style={styles.buttonText}>Male</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.optionButton, gender === "female" && styles.optionButtonActive]}
                    onPress={() => setGender("female")}
                >
                    <Text style={styles.buttonText}>Female</Text>
                </TouchableOpacity>
            </View>

            //Submit Button
            <TouchableOpacity style={[styles.submitButton, { marginTop: 20 }]} onPress={handleSubmit}>
                <Text style={styles.buttonText}>Submit</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        justifyContent: "center",
        backgroundColor: "#c7c7c7",
    },
    label: {
        color: "#000000",
        fontSize: 16,
        marginBottom: 10,
    },
    input: {
        backgroundColor: "#121834",
        color: "#fff",
        borderRadius: 12,
        padding: 14,
        fontSize: 16,
        borderWidth: 1,
        borderColor: "#2b3563",
    },
    buttonRow: {
        flexDirection: "row",
        gap: 12,
        marginTop: 8,
    },
    optionButton: {
        flex: 1,
        backgroundColor: "#121834",
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#2b3563",
    },
    optionButtonActive: {
        backgroundColor: "#2e5bff",
        borderColor: "#6da8ff",
    },
    submitButton: {
        backgroundColor: "#2e5bff",
        borderRadius: 12,
        paddingVertical: 14,
        alignItems: "center",
        marginTop: 20,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
    valueText: {
        marginTop: 18,
        color: "#9fb3f5",
        fontSize: 16,
    },
});