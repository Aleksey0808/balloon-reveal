import React, {useEffect} from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';

const { width, height } = Dimensions.get('window');

const ModalBaby = ({ visible, onClose, onRestart, quantity, gender, genderSelections }) => {
  const fonts = useFont();

  if (!visible) return null;

  const getChildrenText = () => {
    if (gender === 0 || !genderSelections) return 'No children selected';
    const hasBoys = genderSelections.includes('boy');
    const hasGirls = genderSelections.includes('girl');
    if (hasBoys && hasGirls) return 'Boy and Girl';
    if (hasBoys) return 'Boy';
    if (hasGirls) return 'Girl';
    return 'Unknown';
  };

  const getImageByGender = (images) => {
    const boys = genderSelections?.filter((g) => g === 'boy').length || 0;
    const girls = genderSelections?.filter((g) => g === 'girl').length || 0;
    if (boys > 0 && girls === 0) return images.boy;
    if (girls > 0 && boys === 0) return images.girl;
    if (boys > 0 && girls > 0) return images.mixed;
    return images.default;
  };

  const backgroundImages = {
    default: require('../../assets/board/boardBoy.png'),
    boy: require('../../assets/board/boardBoy.png'),
    girl: require('../../assets/board/boardGirl.png'),
    mixed: require('../../assets/board/boardBoy.png'),
  };

  const confettiImages = {
    default: require('../../assets/modal/bluePinkConfetti.png'),
    boy: require('../../assets/modal/blueConfetti.png'),
    girl: require('../../assets/modal/pinkConfetti.png'),
    mixed: require('../../assets/modal/bluePinkConfetti.png'),
  };

  const confettiLeftImages = {
    default: require('../../assets/modal/conffetiLeft.png'),
    boy: require('../../assets/modal/conffetiLeft.png'),
    girl: require('../../assets/modal/conffetiLeftPink.png'),
    mixed: require('../../assets/modal/conffetiLeft.png'),
  };

  const confettiRightImages = {
    default: require('../../assets/modal/conffetiRight.png'),
    boy: require('../../assets/modal/conffetiRight.png'),
    girl: require('../../assets/modal/conffetiRightPink.png'),
    mixed: require('../../assets/modal/conffetiRight.png'),
  };

  const backgroundImage = getImageByGender(backgroundImages);
  const confettiImage = getImageByGender(confettiImages);
  const confettiLeftImage = getImageByGender(confettiLeftImages);
  const confettiRightImage = getImageByGender(confettiRightImages);

  return (
    <View style={styles.overlay}>
      <Image source={confettiImage} style={styles.conffeti} />
      <Image source={confettiLeftImage} style={styles.conffetiLeft} />
      <Image source={confettiRightImage} style={styles.conffetiRight} />

      <ImageBackground
        source={backgroundImage}
        style={styles.modalBackground}
        resizeMode="contain"
      >
        <View style={styles.modalContent}>
          <Text style={[styles.title, { fontFamily: fonts.medium }]}>
            It's {getChildrenText()}!
          </Text>
          <Text style={[styles.subtitle, { fontFamily: fonts.medium }]}>
            {quantity} {quantity === 1 ? 'baby' : 'children'}
          </Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity onPress={onRestart} style={styles.button}>
              <Image
                source={require('../../assets/game/reply.png')}
                style={styles.buttonImage}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={onClose} style={styles.button}>
              <Image
                source={require('../../assets/game/home.png')}
                style={styles.buttonImage}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBackground: {
    width: width * 0.6,
    height: height * 0.9,
    borderRadius: 20,
  },
  conffeti: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    resizeMode: 'cover',
  },
  conffetiLeft: {
    position: 'absolute',
    bottom: 6,
    left: 90,
    resizeMode: 'cover',
    zIndex: 0,
  },
  conffetiRight: {
    position: 'absolute',
    bottom: 6,
    right: 90,
    resizeMode: 'cover',
    zIndex: 0,
  },
  modalContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    marginTop: 40,
    zIndex: 10,
  },
  title: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '900',
    color: '#8E61FF',
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#8E61FF',
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  buttonContainer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 10,
  },
  button: {
    alignItems: 'center',
  },
  buttonImage: {
    resizeMode: 'contain',
  },
});

export default ModalBaby;
