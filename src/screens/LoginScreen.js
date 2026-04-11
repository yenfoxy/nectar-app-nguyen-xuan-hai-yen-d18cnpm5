import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { saveUser, removeUser } from '../services/storageService';

const LoginScreen = ({ onLoginSuccess }) => {   // Nhận callback từ App.js
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Lỗi', 'Vui lòng nhập email và password');
      return;
    }

    const user = {
      id: 1,
      name: 'Yên Nguyễn',
      email: email,
      avatar: 'https://i.pravatar.cc/150',
    };

    await saveUser(user);

    Alert.alert(
      'Đăng nhập thành công 🎉',
      `Chào mừng ${user.name}!`,
      [
        {
          text: 'Vào ứng dụng',
          onPress: onLoginSuccess,   // Gọi callback thay vì navigation
        },
      ]
    );
  };

  const resetLogin = async () => {
    await removeUser();
    Alert.alert('Đã reset', 'Vui lòng đóng Expo Go hoàn toàn rồi mở lại');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.inner}>
        <Text style={styles.title}>Welcome to Nectar</Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginText}>LOGIN</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.resetButton} onPress={resetLogin}>
          <Text style={styles.resetText}>Reset Login (Xóa dữ liệu đăng nhập)</Text>
        </TouchableOpacity>

        <Text style={styles.note}>Password bất kỳ cũng được</Text>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  inner: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#53B175', textAlign: 'center', marginBottom: 60 },
  input: {
    backgroundColor: '#F8F8F8',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  loginButton: {
    backgroundColor: '#53B175',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  loginText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  resetButton: { marginTop: 25, padding: 12, alignItems: 'center' },
  resetText: { color: 'red', fontSize: 14 },
  note: { textAlign: 'center', marginTop: 30, color: '#888', fontSize: 13 },
});

export default LoginScreen;