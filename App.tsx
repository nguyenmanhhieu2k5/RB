import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import ManualScreen from "./screens/ManualScreen";
import AutoScreen from "./screens/AutoScreen";
import StatusScreen from "./screens/StatusScreen";

import { Gamepad2, Camera, Activity } from "lucide-react-native";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: true,
          tabBarActiveTintColor: "#2563eb",
          tabBarStyle: {
            height: 65,
            paddingBottom: 8,
          },
        }}
      >
        <Tab.Screen
          name="Manual"
          component={ManualScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Gamepad2 color={color} size={size} />
            ),
          }}
        />

        {/* 🔥 TAB GIỮA */}
        <Tab.Screen
          name="Auto"
          component={AutoScreen}
          options={{
            tabBarIcon: ({ color }) => (
              <Camera color={color} size={26} />
            ),
          }}
        />

        <Tab.Screen
          name="Status"
          component={StatusScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Activity color={color} size={size} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}