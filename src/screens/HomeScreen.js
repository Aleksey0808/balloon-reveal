import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ImageBackground,
  Image,
  Dimensions,
  Switch,
  ScrollView,
  AppState
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const [currentBallIndex, setCurrentBallIndex] = useState(0);
  const [random, setRandom] = useState(false);
  const [quantity, setQuantity] = useState(0);
  const [gender, setGender] = useState(0);
  const [genderSelections, setGenderSelections] = useState([]); 

  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  const ballImages = [
    { image: require('../../assets/balloon/black.png'), color: 'black' },
    { image: require('../../assets/balloon/blue.png'), color: 'blue' },
    { image: require('../../assets/balloon/green.png'), color: 'green' },
    { image: require('../../assets/balloon/orange.png'), color: 'orange' },
    { image: require('../../assets/balloon/pink.png'), color: 'pink' },
    { image: require('../../assets/balloon/red.png'), color: 'red' },
    { image: require('../../assets/balloon/violet.png'), color: 'violet' },
    { image: require('../../assets/balloon/white.png'), color: 'white' },
    { image: require('../../assets/balloon/yellow.png'), color: 'yellow' },
  ];

  const toggleRandom = () => {
    setRandom((prev) => {
      const newRandom = !prev;
      if (newRandom) {
        const randomIndex = Math.floor(Math.random() * ballImages.length);
        setCurrentBallIndex(randomIndex);
      }
      return newRandom;
    });
  };

  const handlePrev = () => {
    setCurrentBallIndex((prev) => (prev === 0 ? ballImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentBallIndex((prev) => (prev === ballImages.length - 1 ? 0 : prev + 1));
  };

  const handleQuantityIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleQuantityDecrease = () => {
    setQuantity((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const handleGenderIncrease = () => {
    setGender((prev) => {
      const newGender = prev + 1;
      if (newGender > genderSelections.length) {
        setGenderSelections([...genderSelections]); 
      }
      return newGender;
    });
  };

  const handleGenderDecrease = () => {
    setGender((prev) => {
      const newGender = prev > 0 ? prev - 1 : 0;
      if (newGender < genderSelections.length) {
        setGenderSelections(genderSelections.slice(0, newGender)); 
      }
      return newGender;
    });
  };

  const handleGenderSelect = (index, selectedGender) => {
    const updatedSelections = [...genderSelections];
    updatedSelections[index] = selectedGender;
    setGenderSelections(updatedSelections);
  };

  return (
    <ImageBackground
      source={require('../../assets/home.png')}
      style={styles.background}
    >
      <ScrollView style={{flex: 1,}}>
      <View style={styles.header}>
        <TouchableOpacity
        onPress={() => navigation.goBack()}
        >
          <Image 
            source={require('../../assets/button/back.png')}
          />
        </TouchableOpacity>
        <Text style={[styles.title, { fontFamily: fonts.medium }]}>fill your reveal balloon!</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Settings')}
        >
          <Image 
            source={require('../../assets/button/settings_btn.png')}
          />
        </TouchableOpacity>
      </View>
      <SafeAreaView style={styles.container}>
        <View style={styles.board}>
          <Image
            source={require('../../assets/board/choseBalloon.png')}
            style={styles.topImage}
          />
          <View style={styles.carouselContainer}>
            <TouchableOpacity onPress={handlePrev} style={styles.arrowButton}>
              <Image
                source={require('../../assets/elements/leftArrow.png')}
                style={styles.arrow}
              />
            </TouchableOpacity>

            <Image
              source={ballImages[currentBallIndex].image}
              style={styles.ballImage}
            />

            <TouchableOpacity onPress={handleNext} style={styles.arrowButton}>
              <Image
                source={require('../../assets/elements/rightArrow.png')}
                style={styles.arrow}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.board}>
          <View style={styles.boardWrapper}>
            <Text style={[styles.random, { fontFamily: fonts.medium }]}>RANDOM BALLOON</Text>
            <Switch
              value={random}
              onValueChange={toggleRandom}
              trackColor={{ false: '#9B9B9B', true: '#4CAF50' }}
              thumbColor={random ? '#fff' : '#f2f3f4'}
              style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
            />
          </View>
        </View>

        <View style={styles.board}>
          <View style={styles.boardWrapper}>
            <Text style={[styles.random, { fontFamily: fonts.medium, fontSize: 20 }]}>QUANTITY</Text>
            <View style={styles.quantityWrapper}>
              <TouchableOpacity onPress={handleQuantityDecrease}>
                <Image
                  source={require('../../assets/elements/leftArrow.png')}
                  style={styles.quantityArrow}
                />
              </TouchableOpacity>
              <Text style={[styles.quantityText, { fontFamily: fonts.medium }]}>{quantity}</Text>
              <TouchableOpacity onPress={handleQuantityIncrease}>
                <Image
                  source={require('../../assets/elements/rightArrow.png')}
                  style={styles.quantityArrow}
                />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.boardWrapper}>
            <Text style={[styles.random, { fontFamily: fonts.medium, fontSize: 20 }]}>GENDER</Text>
            <View style={styles.quantityWrapper}>
              <TouchableOpacity onPress={handleGenderDecrease}>
                <Image
                  source={require('../../assets/elements/leftArrow.png')}
                  style={styles.quantityArrow}
                />
              </TouchableOpacity>
              <Text style={[styles.quantityText, { fontFamily: fonts.medium }]}>{gender}</Text>
              <TouchableOpacity onPress={handleGenderIncrease}>
                <Image
                  source={require('../../assets/elements/rightArrow.png')}
                  style={styles.quantityArrow}
                />
              </TouchableOpacity>
            </View>
          </View>

          {gender > 0 &&
            Array.from({ length: gender }).map((_, index) => (
              <View key={index} style={styles.genderWrapper}>
                <TouchableOpacity
                  onPress={() => handleGenderSelect(index, 'boy')}
                  style={[
                    styles.genderButton,
                    genderSelections[index] === 'boy' && styles.genderButtonActive,
                  ]}
                >
                  <Image
                    source={
                      genderSelections[index] === 'boy'
                        ? require('../../assets/elements/boyOn.png') 
                        : require('../../assets/elements/boy.png') 
                            }
                    style={styles.genderIcon}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleGenderSelect(index, 'girl')}
                  style={[
                    styles.genderButton,
                    genderSelections[index] === 'girl' && styles.genderButtonActive,
                  ]}
                >
                  <Image
                    source={
                      genderSelections[index] === 'girl'
                        ? require('../../assets/elements/girlOn.png') 
                        : require('../../assets/elements/girl.png') 
                    }
                    style={styles.genderIcon}
                  />
                </TouchableOpacity>
              </View>
            ))}
        </View>
          <TouchableOpacity
          style={{marginTop: 20,}}
          onPress={() =>
            navigation.navigate('Game', {
              ballColor: ballImages[currentBallIndex].color, 
              quantity: quantity,
              gender: gender,
              genderSelections: genderSelections,
            })
          }
          disabled={quantity === 0 || gender === 0 || genderSelections.length === 0}
            >
              <Image 
                source={require('../../assets/button/ready.png')}
              />
          </TouchableOpacity>
      </SafeAreaView>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    paddingBottom: 60,
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 40,
    padding: 20,
  },
  title: {
    width: '200',
    fontSize: 22,
    fontWeight: '900',
    color: '#fff',
    textAlign: 'center',
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  board: {
    backgroundColor: '#F1FDFF',
    borderRadius: 20,
    padding: 20,
    width: width * 0.9,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  boardWrapper: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  topImage: {
    resizeMode: 'contain',
    marginBottom: 20,
  },
  carouselContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  arrowButton: {
    padding: 10,
  },
  arrow: {
    resizeMode: 'contain',
  },
  ballImage: {
    resizeMode: 'contain',
  },
  random: {
    fontSize: 30,
    fontWeight: '900',
    color: '#8E61FF',
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  quantityWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  quantityText: {
    fontSize: 20,
    color: '#8E61FF',
  },
  quantityArrow: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  genderWrapper: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
    marginTop: 10,
  },
  genderButton: {
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  genderButtonActive: {
  },
  genderIcon: {
    resizeMode: 'contain',
  },
});

export default HomeScreen;