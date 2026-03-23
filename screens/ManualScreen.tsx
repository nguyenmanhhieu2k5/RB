import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import ControlCard from "../components/ControlCard";
import RobotPreview from "../components/RobotPreview";

const ManualScreen = () => {
  const handleControl = (part: string, dir: string) => {
    console.log(part, dir);
    // TODO: gửi lệnh tới ESP32
  };

  return (
    <View style={styles.container}>
      
      {/* 🔥 Robot Preview */}
      <RobotPreview />

      {/* Row 1 */}
      <View style={styles.row}>
        <ControlCard
          title="BASE / SHOULDER"
          value="112°"
          onControl={(dir) => handleControl("base", dir)}
        />

        <ControlCard
          title="ELBOW / WRIST"
          value="-45°"
          onControl={(dir) => handleControl("elbow", dir)}
        />
      </View>

      {/* Row 2 */}
      <View style={styles.cardLarge}>
        <Text style={styles.title}>WRIST ROTATE</Text>

        <View style={styles.rotateRow}>
          <TouchableOpacity style={styles.btn} onPress={() => handleControl("wrist", "left")}>
            <Text>↺</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btn} onPress={() => handleControl("wrist", "right")}>
            <Text>↻</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>GRIPPER</Text>

        <View style={styles.gripperRow}>
          <TouchableOpacity style={styles.openBtn} onPress={() => handleControl("gripper", "open")}>
            <Text style={{ color: "#fff" }}>Open</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.closeBtn} onPress={() => handleControl("gripper", "close")}>
            <Text>Close</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom */}
      <View style={styles.bottom}>
        <TouchableOpacity style={styles.homeBtn}>
          <Text>🏠 Home Pos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.sendBtn}>
          <Text style={{ color: "#fff" }}>Send Cmd</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ManualScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f3f4f6",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15, // 👈 cách preview
  },
  cardLarge: {
    marginTop: 15,
    backgroundColor: "#e5e7eb",
    borderRadius: 15,
    padding: 15,
  },
  title: {
    fontSize: 12,
    color: "#6b7280",
    marginBottom: 10,
  },
  rotateRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 15,
  },
  gripperRow: {
    flexDirection: "row",
    gap: 10,
  },
  btn: {
    width: 50,
    height: 50,
    backgroundColor: "#4b5563",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  openBtn: {
    flex: 1,
    backgroundColor: "#3b82f6",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  closeBtn: {
    flex: 1,
    backgroundColor: "#d1d5db",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  bottom: {
    marginTop: "auto",
    flexDirection: "row",
    gap: 10,
  },
  homeBtn: {
    flex: 1,
    padding: 15,
    backgroundColor: "#e5e7eb",
    borderRadius: 10,
    alignItems: "center",
  },
  sendBtn: {
    flex: 1,
    padding: 15,
    backgroundColor: "#2563eb",
    borderRadius: 10,
    alignItems: "center",
  },
});