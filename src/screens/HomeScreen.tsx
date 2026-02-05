import { View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Home } from '@/components/icons';
import { Text, Card, CardHeader, CardTitle, CardContent, Button } from '@/components/ui';

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="border-b border-gray-200 bg-white px-4 py-4">
        <View className="flex-row items-center">
          <Home className="text-primary" size={28} />
          <Text className="ml-2 text-2xl font-bold text-gray-900">Home</Text>
        </View>
        <Text className="mt-1 text-sm text-gray-500">Welcome to your app</Text>
      </View>
      <ScrollView className="flex-1 px-4 pt-4">
        <Card className="mb-4">
          <CardHeader>
            <CardTitle>Getting Started</CardTitle>
          </CardHeader>
          <CardContent>
            <Text className="text-gray-600">
              This is a template app. Customize it to build your own application.
            </Text>
            <Button className="mt-4">
              <Text>Get Started</Text>
            </Button>
          </CardContent>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
