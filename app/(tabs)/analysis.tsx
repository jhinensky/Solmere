import Puzzle from '@/components/FrequencyPicker';
import React from 'react';
import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native';

const HomeScreen = () => {
  return (
    <View style={styles.bgBlue}>
      
      <View style={styles.callBox}>
        {/* grainy effect */}
        <Image 
          source={require('@/assets/images/noise.png') } 
          style={styles.noiseOverlay}
        />

        <Image 
          source={require('@/assets/images/vintage.jpg') } 
          style={styles.vintage}
        />
        
        {/* contact */}
        <View style={styles.imageSection}>
          <ImageBackground 
            source={ require('@/assets/images/contact20.jpg') } 
            style={styles.image}
            resizeMode="cover"
          >
          <View style={styles.grayscaleOverlay} />
          <View style={styles.blackscaleOverlay} />
          <Puzzle/>
          </ImageBackground>
        </View>

        {/* Text section */}
          <View style={styles.options} />
                    
          <View style={styles.clueItem}>
            <Text style={styles.clueNumber}>1.</Text>
            <Text style={styles.clueText}>"Give it up for..."</Text>
          </View>
          
          <View style={styles.clueItem}>
            <Text style={styles.clueNumber}>2.</Text>
            <Text style={styles.clueText}>Maxime Second Partner</Text>
          </View>
          
          <View style={styles.dividerT} />


      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  bgBlue: {
    flexGrow: 1, // makes sure empty space is right color
    backgroundColor: '#c6cdd5',
    justifyContent: 'center',
  },
  callBox: {
    backgroundColor: '#Dbd5c9', 
    overflow: 'hidden',
    position: 'relative',
  },
  noiseOverlay: {
    position: 'absolute',
    height: '100%',
    opacity: 0.1,
    zIndex: 1, // ensures it stays behind content
  },  
  grayscaleOverlay: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgb(0, 0, 0)', // Gray overlay
  mixBlendMode: 'color', // This may not work on all platforms
},  blackscaleOverlay: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: '#D6d2c7', // Gray overlay
  mixBlendMode: 'color', // This may not work on all platforms
},
  vintage: {
    position: 'absolute',
    width: '100%',
    backgroundColor: '#D6d2c7', 
    height: '100%',
    opacity: 0.2,
    zIndex: 1, // ensures it stays behind content
  },
  imageSection: {
    height: 390,
  },
  image: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  options:{
    height: 45,
  },
    dividerT: {
    height: 1,
    backgroundColor: 'white',
  },
  downTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  clueItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  clueNumber: {
    fontWeight: 'bold',
    marginRight: 10,
  },
  clueText: {
    flex: 1,
  },
});

export default HomeScreen;