import { Stack, useRouter } from "expo-router";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";

export default function RootLayout() {
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        contentStyle: { backgroundColor: "transparent", paddingTop: 90 },
        headerShown: true,
        headerTitle: "MACRO CALCULATOR",
        headerTitleAlign: "center",
        headerTransparent: true,
        headerShadowVisible: false,
        headerTintColor: "#000000",
        headerRight: () => (
          <TouchableOpacity onPress={() => router.push("/profile")} style={{ marginRight: 12 }}>
            <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: "#444", alignItems: "center", justifyContent: "center" }}>
              <Text style={{ color: "#fff", fontWeight: "700" }}>U</Text>
            </View>
          </TouchableOpacity>
        ),
      }}
    />
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
});
