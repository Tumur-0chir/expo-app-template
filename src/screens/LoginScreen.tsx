import { useState } from 'react';
import { View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Home, Eye, EyeOff } from 'lucide-react-native';
import { useAuthStore } from '../store/useAuthStore';

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const login = useAuthStore((state) => state.login);

  const handleLogin = async () => {
    if (!phone || !password) return;

    setIsLoading(true);

    // TODO: API call хийх
    setTimeout(() => {
      login({
        id: '1',
        name: 'Хэрэглэгч',
        email: 'user@example.com',
        phone: phone,
      });
      setIsLoading(false);
    }, 1000);
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <View className="flex-1 justify-center px-6">
          {/* Logo */}
          <View className="mb-10 items-center">
            <View className="h-20 w-20 items-center justify-center rounded-2xl bg-primary-500">
              <Home size={40} color="#fff" />
            </View>
            <Text className="mt-4 text-2xl font-bold text-gray-900">Key Bridge</Text>
            <Text className="mt-1 text-gray-500">Түрээсийн зар</Text>
          </View>

          {/* Form */}
          <View className="space-y-4">
            <View>
              <Text className="mb-2 text-sm font-medium text-gray-700">Утасны дугаар</Text>
              <TextInput
                className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-base text-gray-900"
                placeholder="8800 0000"
                placeholderTextColor="#9ca3af"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            </View>

            <View className="mt-4">
              <Text className="mb-2 text-sm font-medium text-gray-700">Нууц үг</Text>
              <View className="relative">
                <TextInput
                  className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 pr-12 text-base text-gray-900"
                  placeholder="••••••••"
                  placeholderTextColor="#9ca3af"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                />
                <Pressable className="absolute right-4 top-3.5" onPress={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff size={22} color="#6b7280" /> : <Eye size={22} color="#6b7280" />}
                </Pressable>
              </View>
            </View>

            <Pressable className="mt-2 self-end">
              <Text className="text-sm text-primary-500">Нууц үг мартсан?</Text>
            </Pressable>

            <Pressable
              className={`mt-6 items-center rounded-xl py-4 ${isLoading || !phone || !password ? 'bg-primary-300' : 'bg-primary-500'}`}
              onPress={handleLogin}
              disabled={isLoading || !phone || !password}>
              <Text className="text-base font-semibold text-white">{isLoading ? 'Уншиж байна...' : 'Нэвтрэх'}</Text>
            </Pressable>
          </View>

          {/* Register link */}
          <View className="mt-8 flex-row justify-center">
            <Text className="text-gray-500">Бүртгэл байхгүй юу? </Text>
            <Pressable>
              <Text className="font-semibold text-primary-500">Бүртгүүлэх</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
