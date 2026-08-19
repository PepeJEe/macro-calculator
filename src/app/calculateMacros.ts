export type userProfile = {
    weight: number; //kg
    height: number; //cm
    gender: "male" | "female";
    age: number;
    goal: "cut" | "maintain" | "bulk";
    activity: "low" | "light" | "moderate" | "active" | "veryActive";
};

export function calculateBMR(profile: userProfile): number {
    const additionalNum = profile.gender === "male" ? 5 : -161;
    const base = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age + additionalNum;

    const activityMultiplier = {
        low: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        veryActive: 1.9
    };

    function calculateTDEE(bmr: number): number {
        return bmr * activityMultiplier[profile.activity];
    }

    let goalMultiplier = 1;

    switch (profile.goal) {
        case "cut":
            goalMultiplier = 0.85;
            break;
        case "maintain":
            goalMultiplier = 1;
            break;
        case "bulk":
            goalMultiplier = 1.2;
            break;
    }

    return calculateTDEE(base) * goalMultiplier;
}