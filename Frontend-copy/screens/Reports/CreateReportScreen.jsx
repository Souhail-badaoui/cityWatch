import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createReport } from "../../api/reportApi";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import * as Location from "expo-location";
import { useAuthStore } from "../../store/authStore";


export default function CreateReportScreen() {
   const router = useRouter();
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Potholes");
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState("");
  const [activeCategory, setActiveCategory] = useState("Potholes");

  const {logout} = useAuthStore()
  const queryClient = useQueryClient();


  // const { data: categoriesData, isLoading: categoriesLoading } = useQuery({
  //   queryKey: ['categories'],
  //   queryFn: fetchCategories,
  // });

  // useEffect(() => {
  //   if (categoriesData && categoriesData.length > 0 && !categoryId) {
  //     setCategory(categoriesData[0].id);
  //   }
  // }, [categoriesData, categoryId]);
    const mutation = useMutation({
    mutationFn: createReport,
    onSuccess: () => {
      queryClient.invalidateQueries(["reports"]);
      router.replace("/reportList");
    },
    onError: (error) => {
      console.log("Error creating report:" , error);
      alert("Failed to create report. Please try again.");
    }
  });
  useEffect(() => {
  (async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Permission to access gallery is required!');
    }
  })();
}, []);
useEffect(() => {
  (async () => {
    const cameraPerm = await ImagePicker.requestCameraPermissionsAsync();
    const galleryPerm = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (cameraPerm.status !== "granted") {
      alert("Camera permission is required!");
    }
    if (galleryPerm.status !== "granted") {
      alert("Gallery permission is required!");
    }
  })();
}, []);

useEffect(() => {
  (async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      alert("Permission to access location is required!");
      return;
    }

    const loc = await Location.getCurrentPositionAsync({});
    setLocation(loc.coords);

    const reverse = await Location.reverseGeocodeAsync({
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    });

    if (reverse.length > 0) {
      const place = reverse[0];
      setAddress(
        `${place.street || ""} ${place.city || ""}`
      );
    }
  })();
}, []);

    const openCamera = async () => {
        const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 0.7,
      });

      if (!result.canceled) {
        const photo = result.assets[0];
        setImage(photo);
        console.log(photo.uri);
      }
    };


  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };
   const submitReport = () => {

  if (!image) {
    alert("Please select an image");
    return;
  }
  if (!location) {
    alert("Location not ready yet");
    return;
  }
  if (!category) {
    alert("Please select a category");
    return;
  }
  const formData = new FormData();

    formData.append("description", description);
    formData.append("category", category);
    formData.append("latitude", String(location.latitude));
    formData.append("longitude", String(location.longitude));
    formData.append("address", address);
     const uriParts = image.uri.split('.');
    const fileType = uriParts[uriParts.length - 1];
    const fileName = image.uri.split('/').pop();

    formData.append("image", {
      uri: image.uri,
      name: fileName || "photo.jpg",
      type: `image/${fileType}`,
    });
    console.log("Submitting report with data:", formData.get('description'), formData.get('category'), formData.get('latitude'), formData.get('longitude'), formData.get('address'), formData.get('image'));

    mutation.mutate(formData);
  };
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

      <View style={styles.header}>
        <Ionicons name="close" size={24} color="#111" />
        <Text style={styles.headerTitle}>Create New Report</Text>
        <Text style={styles.help}>Help</Text>
      </View>

      <View style={styles.uploadBox}>
        <View style={styles.cameraIcon}>
       {image ? (
          <Image source={{ uri: image.uri }} style={{ width: 200, height: 200, borderRadius: 16 }} />
        ) : (
          <>
            <Ionicons name="camera" size={26} color="#2563EB" />
            <Text style={styles.uploadTitle}>Add Photo</Text>
          </>
        )} 
        </View>

        <Text style={styles.uploadDesc}>
          Visual evidence helps Agadir city officials resolve issues faster
        </Text>
        <View style={styles.uploadButtons}>
          <TouchableOpacity style={styles.cameraBtn} onPress={openCamera}>
            <Ionicons name="camera" size={18} color="#fff" />
            <Text style={styles.cameraText}>Camera</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.galleryBtn} onPress={pickImage}>
            <Ionicons name="image" size={18} color="#111" />
     
            <Text style={styles.galleryText}>Gallery</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.sectionTitle}>SELECT CATEGORY</Text>
         <View style={styles.categories}>
      <TouchableOpacity
        style={activeCategory === "Potholes" ? styles.categoryActive : styles.category}
        onPress={() => setActiveCategory("Potholes")}
      >
        <Ionicons name="construct" size={18} color={activeCategory === "Potholes" ? "#fff" : "#111"} />
        <Text style={activeCategory === "Potholes" ? styles.categoryActiveText : styles.categoryText}>
          Potholes
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={activeCategory === "Cleanliness" ? styles.categoryActive : styles.category}
        onPress={() => setActiveCategory("Cleanliness")}
      >
        <Ionicons name="trash" size={18} color={activeCategory === "Cleanliness" ? "#fff" : "#111"} />
        <Text style={activeCategory === "Cleanliness" ? styles.categoryActiveText : styles.categoryText}>
          Cleanliness
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={activeCategory === "Lighting" ? styles.categoryActive : styles.category}
        onPress={() => setActiveCategory("Lighting")}
      >
        <Ionicons name="bulb" size={18} color={activeCategory === "Lighting" ? "#fff" : "#111"} />
        <Text style={activeCategory === "Lighting" ? styles.categoryActiveText : styles.categoryText}>
          Lighting
        </Text>
      </TouchableOpacity>
    
    
</View>

      <Text style={styles.sectionTitle}>DESCRIPTION</Text>

      <TextInput
        placeholder="Provide details about the issue (e.g. precise location, severity, when it started)..."
        style={styles.textArea}
        value={description}
        onChangeText={setDescription}
        multiline
        maxLength={500}
      />

      <Text style={styles.counter}>0/500</Text>
      <Text style={styles.sectionTitle2}>INCIDENT LOCATION</Text>

      <View style={styles.locationBox}>
        <Ionicons name="location" size={20} color="#2563EB" />
        <Text style={styles.locationText}>
            {address || "Getting location..."}
        </Text>
        <TouchableOpacity style={styles.editBtn}>
          <Text style={styles.editText}>Edit</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.submitBtn} onPress={submitReport}>
        <Text style={styles.submitText}> {mutation.isLoading ? "Sending..." : "Submit Report →"}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 13,
    marginTop: 30,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },

  help: {
    color: "#2563EB",
    fontSize: 16,
  },

  uploadBox: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#CBD5E1",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    marginBottom: 30,
  },

  cameraIcon: {
    backgroundColor: "#E0E7FF",
    padding: 16,
    borderRadius: 50,
    marginBottom: 15,
  },

  uploadTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },

  uploadDesc: {
    textAlign: "center",
    color: "#64748B",
    marginBottom: 20,
  },

  uploadButtons: {
    flexDirection: "row",
    gap: 10,
  },

  cameraBtn: {
    flexDirection: "row",
    backgroundColor: "#2563EB",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    alignItems: "center",
    gap: 6,
  },

  cameraText: {
    color: "#fff",
    fontWeight: "bold",
  },

  galleryBtn: {
    flexDirection: "row",
    backgroundColor: "#F1F5F9",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    alignItems: "center",
    gap: 6,
  },

  galleryText: {
    fontWeight: "500",
  },

  sectionTitle: {
    color: "#6B7280",
    fontWeight: "bold",
    marginBottom: 8,
  },
  sectionTitle2:{
    top: -30,
  },

  categories: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 17,
  },

  categoryActive: {
    flexDirection: "row",
    backgroundColor: "#2563EB",
    padding: 12,
    borderRadius: 30,
    alignItems: "center",
    gap: 6,
  },

  categoryActiveText: {
    color: "#fff",
    fontWeight: "bold",
  },

  category: {
    flexDirection: "row",
    backgroundColor: "#F1F5F9",
    padding: 12,
    borderRadius: 30,
    alignItems: "center",
    gap: 6,
  },

  categoryText: {
    fontWeight: "500",
  },

  textArea: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 15,
    height: 100,
    textAlignVertical: "top",
  },

  counter: {
    textAlign: "right",
    color: "#94A3B8",
    marginBottom: 25,
  },

  locationBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 16,
    gap: 8,
    marginBottom: 30,
    top: -18,
  },
  locationText: {
    flex: 1,

  },
  editBtn: {
    backgroundColor: "#E0E7FF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  editText: {
    color: "#2563EB",
    fontWeight: "bold",
  },

  submitBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 30,
    top: -36,
  },

  submitText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
