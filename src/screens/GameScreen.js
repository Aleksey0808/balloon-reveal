import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  Animated
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ScreenOrientation from 'expo-screen-orientation';
import * as Progress from 'react-native-progress';
import ModalBaby from '../components/modalBaby';

const { width, height } = Dimensions.get('window');

const GameScreen = ({ navigation, route }) => {
  const fonts = useFont();
  const { ballColor, quantity, gender, genderSelections } = route.params;
  const [progress, setProgress] = useState(0);
  const [isPressing, setIsPressing] = useState(false);
  const [showExplosion, setShowExplosion] = useState(false); 
  const [showNumber, setShowNumber] = useState(false); 
  const [showModal, setShowModal] = useState(false);
  const scaleValue = useState(new Animated.Value(1))[0];

  const ballImages = {
    black: require('../../assets/game/black.png'),
    blue: require('../../assets/game/blue.png'),
    green: require('../../assets/game/green.png'),
    orange: require('../../assets/game/orange.png'),
    pink: require('../../assets/game/pink.png'),
    red: require('../../assets/game/red.png'),
    violet: require('../../assets/game/violet.png'),
    white: require('../../assets/game/white.png'),
    yellow: require('../../assets/game/yellow.png'),
  };

  const numberImages = {
    2: require('../../assets/game/2.png'),
    3: require('../../assets/game/3.png'),
    4: require('../../assets/game/4.png'),
    5: require('../../assets/game/5.png'),
  };

  const openModalIfLandscape = async () => {
    const orientation = await ScreenOrientation.getOrientationAsync();
    if (
      orientation === ScreenOrientation.Orientation.LANDSCAPE_LEFT ||
      orientation === ScreenOrientation.Orientation.LANDSCAPE_RIGHT
    ) {
      setShowModal(true);
    } else {
      console.warn("Orientation not ready. Skipping modal.");
    }
  };  

  useEffect(() => {
    const timeout = setTimeout(() => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE_LEFT);
    }, 1); 
  
    return () => {
      ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);

    };
  }, []);

  useEffect(() => {
    let interval;
    if (isPressing) {
      interval = setInterval(() => {
        setProgress((prev) => {
          const newProgress = Math.min(prev + 0.01, 1);
          if (newProgress === 1) {
            setShowExplosion(true);
            Animated.timing(scaleValue, {
              toValue: 1.2,
              duration: 300,
              useNativeDriver: true,
            }).start();

            if (gender > 1) {
              setTimeout(() => {
                setShowNumber(true);
                setTimeout(() => {
                  openModalIfLandscape();
                }, 500); 
              }, 1000);
            } else {
              setTimeout(() => {
                openModalIfLandscape(); 
              }, 1000);
            }
          }
          return newProgress;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPressing, scaleValue, gender]);

  const handleRestart = () => {
    setProgress(0);
    setShowExplosion(false);
    setShowNumber(false);
    setShowModal(false);
    scaleValue.setValue(1); 
  };

  const handleGoHome = async () => {
    await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    setShowModal(false);
    navigation.navigate('Home');
  };

  return (
    <ImageBackground
      source={require('../../assets/game.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
        >
          <Image 
            source={require('../../assets/button/back.png')}
          />
      </TouchableOpacity>
      <Text style={[styles.title, { fontFamily: fonts.medium }]}>
        pop the balloon!
      </Text>
      <View style={styles.progressContainer}>
          <Progress.Bar
            progress={progress} 
            width={150} 
            height={15}
            color={ballColor} 
            unfilledColor="#4E19A5" 
            borderWidth={1} 
            borderColor='#fff'
            borderRadius={27} 
            animated={true} 
          />
          <Text style={[styles.progressText, { fontFamily: fonts.medium }]}>
            {Math.round(progress * 100)}%
          </Text>
        </View>

        <View style={styles.lineLeft}>
          <Image source={require('../../assets/game/lineLeft.png')} />
          <Animated.View style={{  position: 'absolute', top: -20, right: -140, transform: [{ scale: scaleValue }] }}>
            <Image
              source={ballImages[ballColor]}
              style={styles.ballImage}
            />
            {showExplosion && (
              <Image
                source={require('../../assets/game/boom.png')} 
                style={styles.explosionImage}
              />
            )}
            {showNumber && gender > 1 && numberImages[gender] && (
              <Image
                source={numberImages[gender]} 
                style={styles.numberImage}
              />
            )}
          </Animated.View>
        </View>
        <View style={styles.lineRight}>
          <TouchableOpacity
            style={styles.button}
            onPressIn={() => setIsPressing(true)} 
            onPressOut={() => setIsPressing(false)} 
          >
            <Image source={require('../../assets/game/button.png')} />
          </TouchableOpacity>
          <Image source={require('../../assets/game/lineRight.png')} />
        </View>
        <ModalBaby
          visible={showModal}
          onClose={handleGoHome}
          onRestart={handleRestart}
          quantity={quantity}
          gender={gender}
          genderSelections={genderSelections}
        />
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
     position: 'relative'
    // padding: 20,
  },
  container: {
    flex: 1,
    justifyContent: 'flex-start', 
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 30,
    left: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#fff',
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
    marginTop: 40,
    marginBottom: 20,
  },
  progressContainer: {
    position: 'absolute',
    top: 40,
    right: 30,
    textAlign: 'center',
    justifyContent: 'center',
  },
  ballImage: {
    resizeMode: 'contain',
    // position: 'absolute',
    // top: -20,
    // right: -140,
    zIndex: 999,
  },
  explosionImage: {
    resizeMode: 'contain',
    position: 'absolute',
    top: -80,
    right: -110,
    zIndex: 1000,
  },
  numberImage: {
    resizeMode: 'contain',
    position: 'absolute',
    top: -20,
    right: -20,
    zIndex: 1001,
  },
  progressText: {
    fontSize: 14,
    color: '#fff',
    marginTop: 5,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  button: {
    position: 'absolute',
    right: 40,
    top: -70,
    zIndex: 999,
  },
  lineLeft: {
    position: 'absolute',
    left: -20,
    top: '40%',
  },
  lineRight: {
    position: 'absolute',
    right: 40,
    bottom: 0,
  },
});

export default GameScreen;