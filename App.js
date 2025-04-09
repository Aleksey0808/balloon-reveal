
import { View, Image, StyleSheet, StatusBar, Text } from "react-native";
import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { FontProvider } from "./src/context/FontContext";
import { SoundProvider } from "./src/context/SoundProvider";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import GameScreen from "./src/screens/GameScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

const Stack = createStackNavigator();

export default function App() {

  return (
    <SoundProvider>
    <FontProvider>
      <NavigationContainer>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </FontProvider>
    </SoundProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#0054B3", 
    position: "absolute",
    height: 90,
  },
  iconWrapper: {
    alignItems: "center",
    justifyContent: "center",
    height: 70, 
    marginTop: 40,
  },
  iconBackground: {
    borderRadius: 52, 
    padding: 4,
  },
  icon: {
    color: '#fff',
    resizeMode: "contain",
  },
  tabLabel: {
    color: '#fff',
    fontSize: 11,
    marginTop: 4,
    width: 70, 
    textAlign: 'center',
  },
});
