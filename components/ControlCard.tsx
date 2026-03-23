import React from "react";
import { View, Text, StyleSheet } from "react-native";
import DirectionPad from "./DirectionPad";

type Props = {
  title: string;
  value: string;
  onControl?: (dir: string) => void;
};

const ControlCard: React.FC<Props> = ({ title, value, onControl }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>

      <DirectionPad onPress={onControl} />

      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

export default ControlCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#e5e7eb",
    borderRadius: 15,
    padding: 15,
    alignItems: "center",
    width: "48%",
  },
  title: {
    fontSize: 12,
    color: "#6b7280",
    marginBottom: 10,
  },
  value: {
    marginTop: 10,
    fontWeight: "bold",
  },
});