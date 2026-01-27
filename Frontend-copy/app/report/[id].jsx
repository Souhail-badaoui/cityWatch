// import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
// import { useLocalSearchParams } from 'expo-router';
// import { useQuery } from '@tanstack/react-query';
// import { fetchReportById } from '../../api/reportApi';

// export default function ReportDetails() {
//   const { id } = useLocalSearchParams();
//   const { data: report, isLoading, isError} = useQuery({
//     queryKey: ['report', id],
//     queryFn: () => fetchReportById(id),
//     enabled: Boolean(id),
//   });

//   if (isLoading) {
//     return (
//       <View style={styles.center}>
//         <ActivityIndicator size="large" />
//       </View>
//     );
//   }

//   if (isError) {
//     return (
//       <View style={styles.center}>
//         <Text>Error loading report</Text>
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>{report.title}</Text>
//       <Text style={styles.label}>Description</Text>
//       <Text style={styles.text}>{report.description}</Text>
//       <Text style={styles.label}>Status</Text>
//       <Text style={styles.status}>{report.status}</Text>
//     <View style={styles.section}>
// <Text style={styles.sectionTitle}>Tracking Progress</Text>


// <View style={styles.step}><Text>✔ Reported • Oct 12, 09:30 AM</Text></View>
// <View style={styles.step}><Text>✔ Assigned to Maintenance • Oct 13, 02:15 PM</Text></View>
// </View>

// <View style={styles.actions}>
// <TouchableOpacity style={styles.supportBtn}><Text style={styles.supportText}>Support</Text></TouchableOpacity>
// <TouchableOpacity style={styles.updateBtn}><Text style={styles.updateText}>Update Report</Text></TouchableOpacity>
// </View>

// <View style={styles.section}>
// <Text style={styles.sectionTitle}>Updates & Comments</Text>
// <View style={styles.comment}>
// <Text style={styles.commentText}>I noticed this too, it's very dark near the grocery shop corner.</Text>
// </View>
// <View style={[styles.comment, styles.adminComment]}>
// <Text style={styles.commentUser}>City Maintenance Team</Text>
// <Text style={styles.commentText}>Technician assigned. Replacement LED unit ordered.</Text>
// </View>
// </View>
//     </View>
    
//   );

// }const styles = StyleSheet.create({
// container: { flex: 1, backgroundColor: '#f5f6fa' },
// imageWrapper: { height: 260 },
// headerImage: { width: '100%', height: '100%' },
// backBtn: {
// position: 'absolute', top: 16, left: 16,
// backgroundColor: '#fff', borderRadius: 20, padding: 10,
// },
// shareBtn: {
// position: 'absolute', top: 16, right: 16,
// backgroundColor: '#fff', borderRadius: 20, padding: 10,
// },
// statusBadge: {
// position: 'absolute', top: 16, alignSelf: 'center',
// backgroundColor: '#e0edff', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20,
// },
// statusText: { color: '#2563eb', fontWeight: '700', fontSize: 12 },
// content: { padding: 16 },
// card: {
// backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 20,
// },
// cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
// category: { fontSize: 12, color: '#2563eb', fontWeight: '600' },
// id: { fontSize: 12, color: '#6b7280' },
// title: { fontSize: 20, fontWeight: '700', marginBottom: 6 },
// location: { color: '#6b7280', marginBottom: 12 },
// description: { color: '#374151', lineHeight: 20 },
// section: { marginBottom: 24 },
// sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 10 },
// step: { paddingVertical: 6 },
// actions: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
// supportBtn: {
// flex: 1, borderWidth: 1, borderColor: '#2563eb', padding: 14, borderRadius: 14, marginRight: 8,
// },
// supportText: { textAlign: 'center', color: '#2563eb', fontWeight: '600' },
// updateBtn: {
// flex: 1, backgroundColor: '#2563eb', padding: 14, borderRadius: 14, marginLeft: 8,
// },
// updateText: { textAlign: 'center', color: '#fff', fontWeight: '600' },
// comment: {
// backgroundColor: '#fff', padding: 14, borderRadius: 14, marginBottom: 10,
// },
// adminComment: { backgroundColor: '#eef2ff' },
// commentUser: { fontWeight: '700', marginBottom: 4 },
// commentText: { color: '#374151' },
// });