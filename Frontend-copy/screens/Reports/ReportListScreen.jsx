import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Image, FlatList } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { fetchReports } from '../../api/reportApi';
import { useRouter } from 'expo-router';
import { Ionicons } from "@expo/vector-icons";
import { useState } from 'react';

export default function HomeScreen() {
  const [active, setActive] = useState("Home");
   const TabItem = ({ label, icon, onPress }) => {
    const isActive = active === label;

     const handlePress = () => {
      setActive(label);
      onPress && onPress();
    };

    return (
      <TouchableOpacity style={styles.tab} onPress={handlePress}>
        <Ionicons
          name={icon}
          size={24}
          color={isActive ? "#2563EB" : "#9CA3AF"}
        />
        <Text style={[styles.label, isActive && styles.labelActive]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };
  const router = useRouter();
    const { data: reports, isLoading, error } = useQuery({
    queryKey: ["reports"],
    queryFn: fetchReports,
  });

  if (isLoading) return <Text>Loading...</Text>;
  if (error) return <Text>Error loading reports</Text>;

  return (
    
    <View style={styles.container}>
   
      <View style={styles.background}>
      <View style={styles.header}>
        <View style={styles.userRow}>
          <View style={styles.avatar}><Text>👤</Text></View>
          <View>
            <Text style={styles.welcome}>Welcome back,</Text>
            <Text style={styles.username}>Ahmed</Text>
          </View>
        </View>
        <View style={styles.bell}><Text>🔔</Text></View>
      </View>
      <View style={styles.searchBox}>
        <Text>🔍</Text>
        <TextInput
          placeholder="Search reports or locations..."
          style={styles.searchInput}
        />
      </View>
    </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters}>
        <View style={[styles.filter, styles.activeFilter]}><Text style={styles.activeText}>All Reports</Text></View>
        <View style={styles.filter}><Text>Roads</Text></View>
        <View style={styles.filter}><Text>Lighting</Text></View>
        <View style={styles.filter}><Text>Sanitation</Text></View>
      </ScrollView>


      <FlatList
      data={reports}
      keyExtractor={item => item.id.toString()}
      renderItem={({ item }) => (
          console.log("REPORT ITEM 👉", item),
        <TouchableOpacity onPress={() => router.push(`/report/${item.id}`)}>
      <View style={styles.card}>
      <Image source={{ uri: item.image }}style={styles.image}/>
        <View style={styles.cardContent}>
         <Ionicons size={16} color="#6b7280"><Text style={styles.category}>{item.category}</Text></Ionicons>
          <Text style={styles.description}>{item.description}</Text>
          <Ionicons name='location' size={16} color="#6b7280"><Text style={styles.address}>Sector 7 ,{item.address}</Text></Ionicons>
          <Text style={styles.date}>{item.date}</Text>
          <Text style={styles.status}>{item.status}</Text>
          </View>
        </View>
        </TouchableOpacity>
        
      )}
      
    />
    
         <View style={styles.tabs}>
      <TabItem label="Home" icon="home-outline" />
      <TabItem label="Map" icon="map-outline"/>
      <TouchableOpacity style={styles.centerBtn} onPress={() => router.push("/reportCreate")}>
        <Text style={styles.centerPlus}>＋</Text>
      </TouchableOpacity>

      <TabItem label="Activity" icon="time-outline"/>
      <TabItem label="Profile" icon="person-outline" onPress={() => router.push("/profile")} />
    </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa', padding: 10, marginTop:30, },
  background: {backgroundColor: '#2563eb', borderRadius: 16, marginBottom: 16, width: 350, left: -5, height: 125, padding: 6, },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  userRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#ffffff', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  welcome: { color: '#e4dddd', fontSize: 12 },
  username: { fontSize: 18, fontWeight: '700', color : '#ffffff' },
  bell: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },

  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 14, height: 59, padding: 12, marginBottom: 16 },
  searchInput: { marginLeft: 8, flex: 1 },

  filters: {maxHeight: 50, marginBottom: 16 },
  filter: { paddingVertical: 8, paddingHorizontal: 16, backgroundColor: '#fff', borderRadius: 20, marginRight: 10, height: 50, alignItems: 'center', justifyContent: 'center' },
  activeFilter: { backgroundColor: '#2563eb' },
  activeText: { color: '#fff' },

  card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, padding: 10, marginBottom: 14, alignItems: 'center', top: 8, left: -9},
  image: { width: 90, height: 90, borderRadius: 12 },
  cardContent: { marginLeft: 10, flex: 1,  },
  category: { fontSize: 12, color: '#6b7280' },
  description: { fontSize: 16, fontWeight: '700', marginVertical: 2 },
  location: { fontSize: 13, color: '#6b7280' },
  address: {fontSize: 12, color: '#9ca3af' },
  status: { fontSize:12, backgroundColor: '#dbeafe', alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, textTransform: 'capitalize', top: -4 },
  resolved: { backgroundColor: '#dcfce7' },
  progress: { backgroundColor: '#ffedd5' },
  reported: { backgroundColor: '#dbeafe' },
  statusText: { fontSize: 12, fontWeight: '600' },

  fab: { position: 'absolute', right: 20, bottom: 20, width: 56, height: 56, borderRadius: 28, backgroundColor: '#2563eb', alignItems: 'center', justifyContent: 'center' },
  fabText: { color: '#fff', fontSize: 26, fontWeight: '700' },
  tab: {
    alignItems: "center",
  },
  tabs: {
    flexDirection: "row",
    height: 70,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "space-around",
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
    top: -21,
  },
  icon: {
    width: 22,
    height: 22,
    borderRadius: 6,
    backgroundColor: "#9CA3AF",
    marginBottom: 4,
  },

  iconActive: {
    backgroundColor: "#2563EB",
  },

  label: {
    fontSize: 12,
    color: "#9CA3AF",
  },

  labelActive: {
    color: "#2563EB",
    fontWeight: "600",
  },

  centerBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  centerPlus: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },
});
