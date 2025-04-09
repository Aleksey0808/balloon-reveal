
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
} from 'react-native';
import * as Updates from "expo-updates";
import * as Progress from 'react-native-progress';
import { useFont } from '../context/FontContext';

const PreviewScreen = ({ navigation }) => {
  const fonts = useFont();
  const [progress, setProgress] = useState(0);
  
  
  async function updatetext() {
    const res = await Updates.checkForUpdateAsync();
    if (res.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) {
          clearInterval(interval); 
          return 1;
        }
        return prev + 0.1; 
      });
    }, 550);

    return () => clearInterval(interval); 
  }, []);

  useEffect(() => {
    updatetext();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Welcome');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <ImageBackground
      source={require('../../assets/loading.png')}
      style={styles.backgroundImg}
    >
      <View style={styles.progressContainer}>
          <Progress.Bar
            progress={progress} 
            width={150} 
            height={15}
            color="#C286FF" 
            unfilledColor="#4E19A5" 
            borderWidth={1} 
            borderColor='#fff'
            borderRadius={27} 
            animated={true} 
          />
            <Image 
            style={styles.loading}
            source={require('../../assets/loadingImg.png')} />
        </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 60, 
  },
  loading: {
    marginTop: 10,
  }
});

export default PreviewScreen;
