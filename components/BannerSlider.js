import { View, Image, StyleSheet, Dimensions } from "react-native";
import Swiper from "react-native-swiper";

const width = Dimensions.get("window").width;

export default function BannerSlider() {
  return (
    <View style={styles.wrapper}>
      <Swiper autoplay showsPagination>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1441986300917-64674bd600d8",
          }}
          style={styles.image}
        />

        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b",
          }}
          style={styles.image}
        />

        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1483985988355-763728e1935b",
          }}
          style={styles.image}
        />
      </Swiper>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    height: 200,
    marginTop: 20,
  },

  image: {
    width: width - 30,
    height: 200,
    borderRadius: 20,
    alignSelf: "center",
  },
});
