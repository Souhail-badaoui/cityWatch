import { View, StyleSheet, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect } from "react";
import { useRouter } from "expo-router";

export default function SplashScreen() {
    const router = useRouter();
    useEffect(() => {
        const timer = setTimeout(() => {
            router.replace("/welcome");
        }, 3000);
        return () => clearTimeout(timer);
    },[]);
            
  return (
    <LinearGradient
      colors={["#0d2f75", "#0B3C8A", "#0E5FD8"]}
      style={styles.container}
    >
     
      <View style={styles.logoContainer}>
        
      </View>
      <Image
        source={require("../../assets/logoCityWatch1.png")}
       style={styles.logo}
      />
      <Image
        source={require("../../assets/logoCityWatch2.png")}
       style={styles.title}
      />
      <View style={styles.loadingContainer}>
        <View style={styles.loadingBar} />
      </View>
    </LinearGradient>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  logoContainer: {
    padding: 20,
    borderRadius: 24,
    marginBottom: 20,
  },
  title:{
    width: 330,
    height: 90,
    marginBottom: 35,
    top: -25,
  },
  logo: {
    width: 330,
    height: 120,
    marginBottom: 45,
    top: -16,
  },
  subtitle: {
    fontSize: 14,
    color: "rgba(255,255,255,0.7)",
    letterSpacing: 4,
    marginTop: 5,
  },

  loadingContainer: {
    position: "absolute",
    bottom: 80,
    width: "60%",
    height: 4,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 10,
    overflow: "hidden",
  },

  loadingBar: {
    width: "75%",
    height: "100%",
    backgroundColor: "#FFFFFF",
  },
});
