import { Dimensions, StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';

const width = Dimensions.get('window').width;

export default function ImageCarousel({ images = [] }: { images: string[] }) {
  const source = images[0];
  return (
    <View style={styles.wrap}>
      <Image source={{ uri: source }} style={styles.image} contentFit="cover" />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width,
    height: 300
  },
  image: {
    width: '100%',
    height: '100%'
  }
});