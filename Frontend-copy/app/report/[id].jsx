import { View, Text, StyleSheet,Image, ActivityIndicator , TextInput, TouchableOpacity , ScrollView} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useEffect } from 'react';
import { fetchReportById, updateReportById , removeReportById } from '../../api/reportApi';
import { useMutation } from '@tanstack/react-query';
import { Alert } from 'react-native';
export default function ReportDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [localStatus, setLocalStatus] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [localDescription, setLocalDescription] = useState('');  

  useEffect(() => {
  if (report?.description) {
    setLocalDescription(report.description);
  }
}, [report]);
  console.log("Report ID:", id);
  const { data: report, isLoading, isError} = useQuery({
    queryKey: ['reports', id],
  queryFn: () => fetchReportById(id),
  enabled: Boolean(id),
    onSuccess: (data) => {  
      setLocalDescription(data.description || "");
    }
  });
  const updateMutation = useMutation({
  mutationFn: ({ id, status, description }) => updateReportById(id, { status, description }),
  onSuccess: (updatedReport) => {
    setLocalStatus(updatedReport.status);
    setLocalDescription(updatedReport.description);
    setIsEditing(false);
    Alert.alert('Success', 'Report updated successfully!');
    queryClient.invalidateQueries(['reports', id]); 
    
  },
});

const handleDelete = () => {
  Alert.alert(
    'Delete Report',
    'are you sur to delete report ?',
    [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await removeReportById(report.id);
            router.replace('/reportList'); 
          } catch (error) {
            Alert.alert('Error', 'Im sorry doesnt exist');
            
          }
        },
        
      },
    ]
  );
};
const handleUpdateReport = () => {
  const newStatus = localStatus === 'pending' ? 'in_progress' : 'resolved';
  updateMutation.mutate({
    id: report.id,
    status: newStatus,
    description: localDescription
  });
  router.replace("/reportList")
};
const handleSaveEdit = () => {
  updateMutation.mutate({
    id: report.id,
    status: localStatus,
    description: localDescription,
  });
  setIsEditing(false); 
};
  console.log("REPORT OBJECT 👉", report);
  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text>Error loading report</Text>
      </View>
    );
  }

    const renderStep = ({ item }) => (
    <View style={styles.step}>
      <Text>✔ {item.description || item.status} • {item.date || ''}</Text>
    </View>
  );

  const renderComment = ({ item }) => (
    <View style={[styles.comment, item.isAdmin && styles.adminComment]}>
      {item.isAdmin && <Text style={styles.commentUser}>City Maintenance Team</Text>}
      <Text style={styles.commentText}>{item.text}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {report.image && (
        <View style={styles.imageWrapper}>
          <Image source={{ uri: report.image }} style={styles.headerImage} />
          <TouchableOpacity style={styles.backBtn} onPress={()=> router.back()}><Text>←</Text></TouchableOpacity>
          <TouchableOpacity style={styles.shareBtn}><Text>⤴</Text></TouchableOpacity>
          <View style={styles.statusBadge}><Text style={styles.statusText}>{report.status?.toUpperCase()}</Text></View>
        </View>
      )}

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.category}>{report.category?.name || 'Category'}</Text>
            <Text style={styles.id}>ID: #{report.id}</Text>
          </View>

          <Text style={styles.title}>{report.id|| 'Report Id'}</Text>
          <Text style={styles.location}>{report.address || report.location}</Text>
    {isEditing ? (
      <View style={styles.buttonsRow}>
        <TouchableOpacity onPress={handleSaveEdit} style={styles.saveBtn}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setIsEditing(false)} style={styles.cancelBtn}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    ) : (
      <TouchableOpacity onPress={() => setIsEditing(true)} style={styles.editBtn}>
        <Text style={styles.editText}>Edit</Text>
      </TouchableOpacity>
    )}
           <TextInput
        style={styles.input1}
        value={localDescription}
        onChangeText={setLocalDescription}
        multiline={true}
        editable={isEditing} 
      />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tracking Progress</Text>
          <View style={styles.step}>
        <View style={styles.circle} />
        <View>
          <Text style={styles.stepTitle}>Reported</Text>
          <Text style={styles.stepDate}>Oct 12, 09:30 AM</Text>
        </View>
      </View>

      <View style={styles.step}>
        <View style={[styles.circle, styles.circleInactive]} />
        <View>
          <Text style={styles.stepTitle}>Assigned to Maintenance</Text>
          <Text style={styles.stepDate}>Oct 13, 02:15 PM</Text>
        </View>
      </View>
      <View style={styles.buttonsRow}>
        <TouchableOpacity style={styles.supportBtn} onPress={handleDelete}>
          
          <Text style={styles.supportText}>Delete Report</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.updateBtn} onPress={handleUpdateReport} >
          <Text style={styles.updateText}>Update Report</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.sectionTitle}>Updates & Comments</Text>

      <View style={styles.comment}>
        <View style={styles.avatar} />
        <View style={styles.commentBox}>
          <Text style={styles.name}>Omar Alami</Text>
          <Text style={styles.commentText}>
            I noticed this too, it's very dark near the grocery shop corner.
            Thanks for reporting!
          </Text>
          <Text style={styles.time}>2h ago</Text>
        </View>
      </View>

      <View style={[styles.comment, styles.adminComment]}>
        <View style={styles.avatar} />
        <View style={styles.commentBox}>
          <Text style={styles.name}>City Maintenance Team</Text>
          <Text style={styles.commentText}>
            Technician assigned. Replacement LED unit ordered for this sector.
          </Text>
          <Text style={styles.time}>1h ago</Text>
        </View>
      </View>
      <View style={styles.addComment}>
        <TextInput
          placeholder="Add a comment..."
          style={styles.input}
        />
        <TouchableOpacity style={styles.sendBtn}>
          <Text style={styles.sendText}>➤</Text>
        </TouchableOpacity>
      </View>
</View>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f6fa' , marginTop: 30},
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  imageWrapper: { height: 260 },
  headerImage: { width: '100%', height: '100%' },

  backBtn: { position: 'absolute', top: 16, left: 16, backgroundColor: '#fff', borderRadius: 20, padding: 10 },
  shareBtn: { position: 'absolute', top: 16, right: 16, backgroundColor: '#fff', borderRadius: 20, padding: 10 },
  statusBadge: { position: 'absolute', top: 16, alignSelf: 'center', backgroundColor: '#e0edff', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  statusText: { color: '#2563eb', fontWeight: '700', fontSize: 12 },

  content: { padding: 16 },

  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 20 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  category: { fontSize: 12, color: '#2563eb', fontWeight: '600' },
  id: { fontSize: 12, color: '#6b7280' },

  title: { fontSize: 20, fontWeight: '700', marginBottom: 6 },
  location: { color: '#6b7280', marginBottom: 12 },
  description: { color: '#374151', lineHeight: 20 },

  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 10 },
 step: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  circle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#2563EB",
    marginRight: 12,
  },

  circleInactive: {
    backgroundColor: "#CBD5E1",
  },

  stepTitle: {
    fontSize: 15,
    fontWeight: "600",
  },

  stepDate: {
    fontSize: 12,
    color: "#6B7280",
  },

  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 16,
  },

  supportBtn: {
    borderWidth: 1,
    borderColor: "#f81010",
    paddingVertical: 15,
    paddingHorizontal: 31,
    borderRadius: 25,
  },

  supportText: {
    color: "#f51616",
    fontWeight: "600",
  },

  updateBtn: {
    backgroundColor: "#2563EB",
    paddingVertical: 15,
    paddingHorizontal: 39,
    borderRadius: 25,
  },

  updateText: {
    color: "#fff",
    fontWeight: "600",
  },

  comment: {
    flexDirection: "row",
    marginBottom: 14,
  },

  adminComment: {
    backgroundColor: "#EEF2FF",
    padding: 8,
    borderRadius: 12,
  },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#CBD5E1",
    marginRight: 10,
  },

  commentBox: {
    flex: 1,
  },

  name: {
    fontWeight: "600",
    marginBottom: 2,
  },

  commentText: {
    fontSize: 14,
    color: "#374151",
  },

  time: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 4,
  },

  addComment: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  input: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    top: -27,
    
  },
    input1: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    
  },

  sendBtn: {
    marginLeft: 8,
    backgroundColor: "#2563EB",
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
     top: -26,
  },

  sendText: {
    color: "#fff",
    fontSize: 18,
  },
   buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 16,
  },
  saveBtn: {
    backgroundColor: "#2563EB",
    padding: 12,
    borderRadius: 8,
  },
  cancelBtn: {
    backgroundColor: "#FF4040",
    padding: 12,
    borderRadius: 8,
  },
  editBtn: {
    backgroundColor: "#376cfd",
    padding: 10,
    width: 50,
    borderRadius: 12,
  },
  saveText: { color: "#fff", fontWeight: "600" },
  cancelText: { color: "#fff", fontWeight: "600" },
  editText: { color: "#fff", fontWeight: "600" },
});