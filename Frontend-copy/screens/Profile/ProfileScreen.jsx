// ProfileScreen.js
// React Native (Expo / Android)
// JavaScript ONLY – clean & beginner friendly
// Components used: View, Text, Image, ScrollView, TouchableOpacity, Switch

import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Switch } from 'react-native';

export default function ProfileScreen() {
  const [notifications, setNotifications] = useState(true);

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{ width: 20 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.profileBox}>
          <Image
            source={{ uri: 'https://via.placeholder.com/150' }}
            style={styles.avatar}
          />
          <View style={styles.badge}><Text style={{ color: '#fff' }}>✔</Text></View>

          <Text style={styles.name}>Ahmed Mansouri</Text>
          <Text style={styles.location}>📍 Agadir Citizen</Text>
          <Text style={styles.member}>Member since Oct 2023</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statTitle}>Reports Made</Text>
            <Text style={styles.statNumber}>12</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statTitle}>Resolved</Text>
            <Text style={styles.statNumber}>8</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statTitle}>Points</Text>
            <Text style={styles.statNumber}>450</Text>
          </View>
        </View>
        <Text style={styles.sectionTitle}>Account Settings</Text>

        <View style={styles.settingItem}>
          <Text>🔔 Push Notifications</Text>
          <Switch value={notifications} onValueChange={setNotifications} />
        </View>

        <TouchableOpacity style={styles.settingItem}>
          <Text>🛡️ Privacy & Security</Text>
          <Text>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem}>
          <Text>🌐 App Language</Text>
          <Text style={styles.value}>English</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingItem}>
          <Text>❓ Support & Feedback</Text>
          <Text>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <Text style={styles.version}>CITYWATCH AGADIR V2.4.0</Text>

      </ScrollView>
      <View style={{ height: 20 }} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa', padding: 16 },

  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  back: { fontSize: 20, color: '#2563eb' },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '700' },

  profileBox: { alignItems: 'center', marginBottom: 20 },
  avatar: { width: 110, height: 110, borderRadius: 55 },
  badge: {
    position: 'absolute', right: 120 / 2 - 10, top: 80,
    backgroundColor: '#2563eb', borderRadius: 14, padding: 6,
  },
  name: { fontSize: 20, fontWeight: '700', marginTop: 10 },
  location: { color: '#2563eb', marginTop: 4 },
  member: { color: '#6b7280', marginTop: 4 },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  statCard: {
    flex: 1, backgroundColor: '#fff', borderRadius: 16, padding: 14, marginHorizontal: 4, alignItems: 'center',
  },
  statTitle: { color: '#6b7280', fontSize: 12, textAlign: 'center' },
  statNumber: { fontSize: 20, fontWeight: '700', marginTop: 6 },

  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 10 },

  settingItem: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#fff', padding: 16, borderRadius: 14, marginBottom: 10,
  },
  value: { color: '#6b7280' },

  logoutBtn: {
    backgroundColor: '#fee2e2', padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 10,
  },
  logoutText: { color: '#dc2626', fontWeight: '700' },

  version: { textAlign: 'center', color: '#9ca3af', marginTop: 20, fontSize: 12 },
});
