import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text, View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts } from '@/constants/Typography';

export default function AppHeader() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.row, { paddingTop: insets.top + 12 }]}>
      <View style={styles.brand}>
        <View style={[styles.logoMark, { backgroundColor: colors.primarySoft }]}>
          <Ionicons name="leaf" size={16} color={colors.primary} />
        </View>
        <Text style={[styles.wordmark, { color: colors.text, fontFamily: fonts.headingBold }]}>
          BreatheFree
        </Text>
      </View>
      <Pressable
        testID="settings-button"
        accessibilityLabel="Settings"
        style={[styles.iconButton, { backgroundColor: colors.card2 }]}
        onPress={() => router.push('/settings')}>
        <Ionicons name="settings-outline" size={19} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoMark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordmark: {
    fontSize: 17,
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
