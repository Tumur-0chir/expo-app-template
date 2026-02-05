import { View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Settings, Bell, LogOut, ChevronRight } from '@/components/icons';
import { Text, Avatar, AvatarFallback } from '@/components/ui';
import { useAuthStore } from '@/store/useAuthStore';

function MenuItem({
  icon: Icon,
  label,
  onPress,
  danger,
}: {
  icon: React.ComponentType<{ size: number; className?: string }>;
  label: string;
  onPress?: () => void;
  danger?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center justify-between border-b border-gray-100 bg-white px-4 py-4">
      <View className="flex-row items-center">
        <Icon size={20} className={danger ? 'text-red-500' : 'text-gray-500'} />
        <Text className={danger ? 'ml-3 text-red-500' : 'ml-3 text-gray-900'}>{label}</Text>
      </View>
      <ChevronRight size={20} className="text-gray-300" />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="bg-white px-4 py-4">
        <Text className="text-2xl font-bold text-gray-900">Profile</Text>
      </View>

      <View className="items-center bg-white py-6">
        <Avatar className="h-20 w-20">
          <AvatarFallback>
            <User size={40} className="text-primary" />
          </AvatarFallback>
        </Avatar>
        <Text className="mt-3 text-xl font-semibold text-gray-900">{user?.name || 'User'}</Text>
        <Text className="mt-1 text-sm text-gray-500">{user?.email || 'user@example.com'}</Text>
      </View>

      <View className="mt-4">
        <MenuItem icon={Settings} label="Settings" />
        <MenuItem icon={Bell} label="Notifications" />
        <MenuItem icon={LogOut} label="Logout" onPress={logout} danger />
      </View>
    </SafeAreaView>
  );
}
