import { Ionicons } from '@expo/vector-icons';
import { StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts } from '@/constants/Typography';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  sublabel?: string;
  filled?: boolean;
};

export default function StatCard({ icon, label, value, sublabel, filled = false }: Props) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];
  const fg = filled ? colors.onPrimary : colors.text;
  const fgMuted = filled ? colors.onPrimary + 'C7' : colors.muted;

  return (
    <View style={[styles.card, { backgroundColor: filled ? colors.primary : colors.card2 }]}>
      <View style={styles.topRow}>
        <Ionicons name={icon} size={16} color={fg} />
        {filled && <Ionicons name="arrow-forward-circle" size={18} color={colors.onPrimary + 'D9'} />}
      </View>
      <Text style={[styles.value, { color: fg, fontFamily: fonts.headingBold }]}>{value}</Text>
      <Text style={[styles.label, { color: fgMuted, fontFamily: fonts.bodySemiBold }]}>{label}</Text>
      {sublabel && <Text style={[styles.sublabel, { color: fgMuted }]}>{sublabel}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 20,
    padding: 16,
    gap: 3,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  value: {
    fontSize: 24,
  },
  label: {
    fontSize: 12.5,
  },
  sublabel: {
    fontSize: 11,
  },
});
