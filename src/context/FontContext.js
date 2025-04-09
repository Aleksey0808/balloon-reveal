import React, { createContext, useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useFonts, Orbitron_400Regular, Orbitron_700Bold, Orbitron_900Bold } from '@expo-google-fonts/orbitron';    

const FontContext = createContext();

export const FontProvider = ({ children }) => { 
  const [fontsLoaded] = useFonts({
    Orbitron_400Regular,
    Orbitron_700Bold,
    // Orbitron_900Bold
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <FontContext.Provider
      value={{
        regular: 'Orbitron_400Regular', 
        medium: 'Orbitron_700Bold', 
        bold: 'Orbitron_900Bold', 
      }}
    >
      {children}
    </FontContext.Provider>
  );
};

export const useFont = () => useContext(FontContext);
