import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Home, Building2 } from 'lucide-react-native';
import { RootStackParamList } from '../navigation/types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function AddScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="bg-white px-4 py-4">
        <Text className="text-2xl font-bold text-gray-900">Зар нэмэх</Text>
        <Text className="mt-1 text-sm text-gray-500">Түрээсийн зар оруулах</Text>
      </View>

      <View className="flex-1 px-4 pt-6">
        <Pressable
          onPress={() => navigation.navigate('AddProperty')}
          className="mb-4 flex-row items-center rounded-xl bg-white p-4 shadow-sm">
          <View className="rounded-full bg-primary-100 p-3">
            <Home size={24} color="#3b82f6" />
          </View>
          <View className="ml-4 flex-1">
            <Text className="text-lg font-semibold text-gray-900">Байр түрээслүүлэх</Text>
            <Text className="text-sm text-gray-500">Орон сууц, байрны зар оруулах</Text>
          </View>
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate('AddProperty')}
          className="mb-4 flex-row items-center rounded-xl bg-white p-4 shadow-sm">
          <View className="rounded-full bg-green-100 p-3">
            <Building2 size={24} color="#22c55e" />
          </View>
          <View className="ml-4 flex-1">
            <Text className="text-lg font-semibold text-gray-900">Оффис түрээслүүлэх</Text>
            <Text className="text-sm text-gray-500">Оффис, ажлын байрны зар оруулах</Text>
          </View>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
