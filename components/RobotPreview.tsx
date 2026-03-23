import React, { useRef } from "react";
import { View, Text, StyleSheet } from "react-native";
import { GLView } from "expo-gl";
import { Renderer } from "expo-three";
import * as THREE from "three";

export default function RobotPreview() {
  const onContextCreate = async (gl: any) => {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      gl.drawingBufferWidth / gl.drawingBufferHeight,
      0.1,
      1000
    );

    camera.position.z = 4;

    const renderer = new Renderer({ gl });
    renderer.setSize(gl.drawingBufferWidth, gl.drawingBufferHeight);

    // light
    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(5, 5, 5);
    scene.add(light);

    // demo: robot fake bằng box (test trước)
    const geometry = new THREE.BoxGeometry(1, 2, 1);
    const material = new THREE.MeshStandardMaterial({ color: 0x888888 });
    const robot = new THREE.Mesh(geometry, material);
    scene.add(robot);

    const render = () => {
      requestAnimationFrame(render);

      robot.rotation.y += 0.01; // quay nhẹ cho đẹp

      renderer.render(scene, camera);
      gl.endFrameEXP();
    };
    render();
  };

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Live Preview</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Online</Text>
        </View>
      </View>

      {/* 3D */}
      <GLView style={styles.gl} onContextCreate={onContextCreate} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f9fafb",
    borderRadius: 16,
    padding: 12,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  title: {
    fontWeight: "600",
  },
  badge: {
    backgroundColor: "#22c55e",
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  badgeText: {
    color: "#fff",
    fontSize: 12,
  },
  gl: {
    height: 150, // 👈 nhỏ gọn như hình
    borderRadius: 12,
    overflow: "hidden",
  },
});