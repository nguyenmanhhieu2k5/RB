import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Play, Settings } from "lucide-react-native";

export default function AutoScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Auto Mode</Text>
      <Text style={styles.sub}>Vision Recognition Active</Text>

      {/* Camera Preview */}
      <View style={styles.cameraBox}>
        <Text style={styles.live}>● LIVE</Text>
        <Text style={styles.fps}>30 FPS</Text>

        {/* Detect box */}
        <View style={styles.detectBox}>
          <Text style={styles.detectText}>Plastic Bottle</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.row}>
        <View style={styles.stat}>
          <Text style={styles.number}>142</Text>
          <Text style={styles.label}>PLASTIC</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.number}>89</Text>
          <Text style={styles.label}>METAL</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.number}>56</Text>
          <Text style={styles.label}>PAPER</Text>
        </View>
      </View>

      {/* System */}
      <View style={styles.system}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <Settings />
          <View>
            <Text>Auto Sorting</Text>
            <Text style={{ color: "green" }}>System Ready</Text>
          </View>
        </View>

        <Text>02:14:59</Text>
      </View>

      {/* Button */}
      <TouchableOpacity style={styles.btn}>
        <Play color="#fff" />
        <Text style={styles.btnText}>START PROCESS</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f3f4f6",
  },
  header: {
    fontSize: 18,
    fontWeight: "bold",
  },
  sub: {
    color: "#6b7280",
    marginBottom: 10,
  },
  cameraBox: {
    height: 200,
    backgroundColor: "#111",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  live: {
    position: "absolute",
    top: 10,
    left: 10,
    color: "red",
  },
  fps: {
    position: "absolute",
    top: 10,
    right: 10,
    color: "#fff",
  },
  detectBox: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 20,
  },
  detectText: {
    fontWeight: "bold",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  stat: {
    backgroundColor: "#e5e7eb",
    flex: 1,
    marginHorizontal: 5,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  number: {
    fontSize: 18,
    fontWeight: "bold",
  },
  label: {
    fontSize: 12,
    color: "#6b7280",
  },
  system: {
    marginTop: 15,
    backgroundColor: "#e5e7eb",
    padding: 15,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  btn: {
    marginTop: 15,
    backgroundColor: "#2563eb",
    padding: 15,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
});