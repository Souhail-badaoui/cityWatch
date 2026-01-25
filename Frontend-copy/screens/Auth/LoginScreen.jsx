import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { useMutation } from '@tanstack/react-query';
import { login } from '../../api/authApi';
import { router } from 'expo-router';
import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const {login:setLogin} = useAuthStore()
   const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      console.log('TOKEN:', data.token);
      setLogin(data.token, data.user);
      alert('Login successful');
      router.replace('/reportList');
    },
    onError: () => alert('Login failed'),
  });
  return (
    <View style={styles.container}>

      <View style={styles.iconBox}>
        <Text style={styles.icon}>🏢</Text>
      </View>
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>Leave your information so that the city's complaints can be processed.</Text>

      <Text style={styles.label}>Email</Text>
      <TextInput
        placeholder="name@example.com"
        style={styles.input}
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <Text style={styles.label}>Password</Text>
      <TextInput
        placeholder="Enter your password"
        style={styles.input}
        secureTextEntry
        value= {password}
        onChangeText={setPassword}
      />

      <Text style={styles.forgot}>Forgot your password?</Text>
      <TouchableOpacity style={styles.button} onPress={() => mutation.mutate({email, password })}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
      <Text style={styles.or}>Or complete with</Text>
      <View style={styles.socialRow}>
        <View style={styles.socialBtn}><Text>Google</Text></View>
        <View style={styles.socialBtn}><Text>Apple</Text></View>
      </View>
      <Text style={styles.footer}>Don't you have an account?<Text style={styles.create} onPress={()=> router.push("/register")}>Sign Up</Text></Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
    justifyContent: 'center',
  },
  appName: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
  },
  iconBox: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: '#1e5ae8',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  icon: { fontSize: 32, color: '#fff' },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: '#6b7280',
    marginVertical: 10,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    color: '#1e5ae8',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  forgot: {
    textAlign: 'right',
    color: '#1e5ae8',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#1e5ae8',
    padding: 16,
    borderRadius: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  or: {
    textAlign: 'center',
    marginVertical: 20,
    color: '#6b7280',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  socialBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginHorizontal: 6,
  },
  footer: {
    textAlign: 'center',
    color: '#6b7280',
  },
  create: {
    color: '#1e5ae8',
    fontWeight: '700',
  },
});
