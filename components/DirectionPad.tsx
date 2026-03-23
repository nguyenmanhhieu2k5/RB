import React from "react";
import { View, TouchableOpacity, StyleSheet, Text } from "react-native";

type Props = {
  onPress?: (dir: string) => void;
};

const DirectionPad: React.FC<Props> = ({ onPress }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.btn} onPress={() => onPress?.("up")}>
        <Text>↑</Text>
      </TouchableOpacity>

      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={() => onPress?.("left")}>
          <Text>↺</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn} onPress={() => onPress?.("right")}>
          <Text>↻</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.btn} onPress={() => onPress?.("down")}>
        <Text>↓</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DirectionPad;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 8,
  },
  row: {
    flexDirection: "row",
    gap: 8,
  },
  btn: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#4b5563",
    justifyContent: "center",
    alignItems: "center",
  },
});