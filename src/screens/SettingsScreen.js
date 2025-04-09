import React from 'react';
import { View, Text, TouchableOpacity, Switch, StyleSheet, Alert, ImageBackground, Image, Dimensions, Linking } from 'react-native';
import { useFont } from '../context/FontContext';
import { useSound } from '../context/SoundProvider'; 
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const SettingsScreen = ({navigation}) => {
  const fonts = useFont();
  const { isMusicOn, setIsMusicOn } = useSound(); 

  const handlePrivacyPolicy = () => {
    Linking.openURL('https://consumerhub.digital/balloonreveal-policy');
  };

  const toggleMusic = () => {
    setIsMusicOn(prev => !prev);
  };

  return (
    <ImageBackground source={require('../../assets/home.png')} style={{flex: 1, }}>
      <View style={styles.header}>
        <TouchableOpacity
        style={styles.button}
          onPress={() => navigation.goBack()}
          >
          <Image 
            source={require('../../assets/button/back.png')}
          />
        </TouchableOpacity>
        <Text style={[styles.title, { fontFamily: fonts.medium }]}>Settings</Text>
      </View>
      <SafeAreaView style={styles.container}>
      <View style={styles.board}>
      <View style={styles.settingRow}>
        <Text style={[styles.label, { fontFamily: fonts.regular }]}>
          Music
        </Text>
        <Switch
          value={isMusicOn}
          onValueChange={toggleMusic}
          trackColor={{ false: '#ccc', true: '#4CAF50' }}
          thumbColor={isMusicOn ? '#fff' : '#f4f3f4'}
        />
      </View>
      <View>
      <TouchableOpacity
        style={styles.wrapperPolicy}
        onPress={handlePrivacyPolicy}>
        <Text style={styles.policyText}>Privacy Policy</Text>
      </TouchableOpacity>
      </View>
      </View>
    </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    padding: 20,
  },
  button: {
    position: 'absolute',
    left: 20,
    top: 20,
  },
  board: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    backgroundColor: '#F1FDFF',
    borderRadius: 20,
    padding: 20,
    width: width * 0.9,
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#8E61FF',
    textAlign: 'center',
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  settingRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    marginBottom: 10,
  },
  label: {
    fontSize: 24,
    fontWeight: '900',
    color: '#8E61FF',
    textAlign: 'center',
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  resetButton: {
    backgroundColor: '#F44336',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 30,
    alignItems: 'center',
  },
  resetButtonText: {
    fontSize: 18,
    color: '#fff',
  },
  wrapperPolicy: {
    justifyContent: 'center',
    marginVertical: 10,
  },
  policyText: {
    fontSize: 24,
    fontWeight: '900',
    color: '#8E61FF',
    textAlign: 'center',
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
    textDecorationLine: 'underline'
  },
});

export default SettingsScreen;