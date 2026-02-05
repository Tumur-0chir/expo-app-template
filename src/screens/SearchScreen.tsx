import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search } from '@/components/icons';
import { Text, Input } from '@/components/ui';

export default function SearchScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="border-b border-gray-200 bg-white px-4 py-4">
        <Text className="text-2xl font-bold text-gray-900">Search</Text>
      </View>
      <View className="px-4 pt-4">
        <Input placeholder="Search..." />
      </View>
      <View className="flex-1 items-center justify-center px-4">
        <Search size={48} className="text-gray-300" />
        <Text className="mt-4 text-center text-lg text-gray-400">Search for something</Text>
      </View>
    </SafeAreaView>
  );
}
