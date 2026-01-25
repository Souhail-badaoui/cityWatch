import {View, Text, StyleSheet, Image, FlatList, Dimensions, TouchableOpacity, Animated,} from "react-native";
import { useRef } from "react";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

const slides = [
  {
    id: "1",
    image: require("../../assets/agadir1.jpg"),
    title: "Agadir Together",
    description:
      "Join thousands of citizens in making our city cleaner, safer, and better.",
  },
  {
    id: "2",
    image: require("../../assets/agadir2.jpg"),
    title: "Report Issues Easily",
    description:
      "Report problems in seconds and help improve your neighborhood.",
  },
  {
    id: "3",
    image: require("../../assets/agadir3.jpg"),
    title: "Track Progress",
    description:
      "Follow real-time updates and see issues getting resolved.",
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const scrollX = useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.skip}>
        <Text style={styles.skipText} onPress={()=> router.push('/login')}>Skip</Text>
      </TouchableOpacity>

      <Animated.FlatList
        data={slides}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        renderItem={({ item, index }) => {
          const inputRange = [
            (index - 1) * width,
            index * width,
            (index + 1) * width,
          ];

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.3, 1, 0.3],
            extrapolate: "clamp",
          });

          return (
            <Animated.View style={[styles.slide, { opacity }]}>
              <Image source={item.image} style={styles.image} />
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.description}>{item.description}</Text>
            </Animated.View>
          );
        }}
      />

      <View style={styles.dotsContainer}>
        {slides.map((_, index) => {
          const dotOpacity = scrollX.interpolate({
            inputRange: [
              (index - 1) * width,
              index * width,
              (index + 1) * width,
            ],
            outputRange: [0.3, 1, 0.3],
            extrapolate: "clamp",
          });

          return (
            <Animated.View
              key={index}
              style={[styles.dot, { opacity: dotOpacity }]}
            />
          );
        })}
      </View>

      <TouchableOpacity style={styles.button} onPress={()=> router.push('/login')}>
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    paddingTop: 60,
  },

  skip: {
    position: "absolute",
    top: 50,
    right: 20,
    zIndex: 10,
  },
  skipText: {
    fontSize: 16,
    color: "#64748B",
  },

  slide: {
    width,
    alignItems: "center",
    paddingHorizontal: 20,
  },

  image: {
    width: "100%",
    height: 260,
    borderRadius: 28,
    marginBottom: 70,
    top: 65,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0350cc",
    textAlign: "center",
    marginBottom: 45,
    top: 30,
  },

  description: {
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 24,
  },

  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 20,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#1D4ED8",
    marginHorizontal: 5,
    top: -110,
  },

  button: {
    backgroundColor: "#1D4ED8",
    marginHorizontal: 20,
    marginBottom: 30,
    top: -80,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },
});
