import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Wifi, Activity, RotateCw } from "lucide-react-native";

export default function StatusScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>System Status</Text>
      <Text style={styles.sub}>Diagnostics & Logs</Text>

      {/* NETWORK */}
      <Text style={styles.section}>NETWORK</Text>
      <View style={styles.card}>
        <View style={styles.rowBetween}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <Wifi />
            <View>
              <Text style={styles.title}>WebSocket</Text>
              <Text style={styles.subText}>Secure Connection</Text>
            </View>
          </View>

          <View style={styles.online}>
            <Text style={{ color: "green", fontWeight: "bold" }}>
              ● ONLINE
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.info}>IP Address: 192.168.1.100</Text>
        <Text style={styles.info}>Port: 8081</Text>
        <Text style={styles.info}>Latency: 24ms</Text>
        <Text style={styles.info}>Uptime: 04:12:33</Text>
      </View>

      {/* SERVO HEALTH */}
      <Text style={styles.section}>SERVO HEALTH</Text>

      <View style={styles.grid}>
        {[
          { name: "Base Rotation", temp: "42°C", amp: "0.8A" },
          { name: "Shoulder", temp: "45°C", amp: "1.2A" },
          { name: "Elbow", temp: "38°C", amp: "0.5A" },
          { name: "Wrist Pitch", temp: "36°C", amp: "0.3A" },
          { name: "Wrist Rotate", temp: "35°C", amp: "0.2A" },
          { name: "Gripper", temp: "34°C", amp: "0.1A" },
        ].map((item, index) => (
          <View key={index} style={styles.servoCard}>
            <View style={styles.rowBetween}>
              <RotateCw size={18} />
              <Text style={styles.dot}>●</Text>
            </View>

            <Text style={styles.servoName}>{item.name}</Text>
            <Text style={styles.servoInfo}>
              {item.temp} • {item.amp}
            </Text>
          </View>
        ))}
      </View>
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
  section: {
    marginTop: 10,
    marginBottom: 5,
    color: "#6b7280",
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  online: {
    backgroundColor: "#d1fae5",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  divider: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginVertical: 10,
  },
  title: {
    fontWeight: "bold",
  },
  subText: {
    color: "#6b7280",
    fontSize: 12,
  },
  info: {
    marginTop: 3,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  servoCard: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
  },
  servoName: {
    marginTop: 8,
    fontWeight: "bold",
  },
  servoInfo: {
    color: "#6b7280",
    fontSize: 12,
  },
  dot: {
    color: "green",
  },
});