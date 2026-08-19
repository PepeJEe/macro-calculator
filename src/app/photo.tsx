import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import { useRef, useState } from "react";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CameraScreen() {
    const [facing, setFacing] = useState<CameraType>("back");
    const [permission, requestPermission] = useCameraPermissions();
    const cameraRef = useRef<CameraView>(null);

    if (!permission) {
        // Permission is still loading
        return <View style={styles.container} />;
    }

    if (!permission.granted) {
        // Permission has not been granted yet
        return (
            <View style={styles.container}>
                <Text>We need your permission to show the camera</Text>
                <Button onPress={requestPermission} title="Grant permission" />
            </View>
        );
    }




    const takePicture = async () => {
        if (!cameraRef.current) { return; }
        const photo = await cameraRef.current.takePictureAsync();

        const formData = new FormData();
        formData.append("image", {
            uri: photo.uri,
            type: "image/jpeg",
            name: "photo.jpg",
        } as any);

        const response = await fetch("http://macro.pepevapp.com/upload", {
            method: "POST",
            body: formData,
        });

        if (!response.ok) {
            console.error("Upload failed", await response.text());
        } else {
            console.log("Uploaded successfully");
        }
    };




    function switchCameraFacing() {
        setFacing(current => (current === "back" ? "front" : "back"));
    }

    return (
        <View style={styles.container}>
            <CameraView ref={cameraRef} style={styles.camera} facing={facing} />
            <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.button} onPress={switchCameraFacing}>
                    <Text style={styles.text}>Flip Camera</Text>
                </TouchableOpacity>
            </View>
            <View style={styles.photoContainer}>
                <TouchableOpacity style={styles.button} onPress={takePicture}>
                    <Text style={styles.text}>Take Photo</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
    },
    camera: {
        flex: 1,
    },
    buttonContainer: {
        position: "absolute",
        top: 20,
        right: 20,
    },
    photoContainer: {
        position: "absolute",
        bottom: 20,
    },
    button: {
        padding: 10,
        borderRadius: 30,
        width: 55,
        height: 55,
        borderWidth: 2,
        borderColor: "white",
        justifyContent: "center",
        alignItems: "center",
    },
    text: {
        color: "white",
        fontSize: 12,
        textAlign: "center",
    },
});
