import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart } from 'lucide-react-native';

export default function FavoritesScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="bg-white px-4 py-4">
        <Text className="text-2xl font-bold text-gray-900">Хадгалсан</Text>
        <Text className="mt-1 text-sm text-gray-500">Таны хадгалсан зарууд</Text>
      </View>

      <View className="flex-1 items-center justify-center px-4">
        <Heart size={48} color="#d1d5db" />
        <Text className="mt-4 text-center text-lg text-gray-400">Хадгалсан зар байхгүй байна</Text>
        <Text className="mt-2 text-center text-sm text-gray-400">Таалагдсан зараа зүрхэн дээр дарж хадгална уу</Text>
      </View>
    </SafeAreaView>
  );
}
