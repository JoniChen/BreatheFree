import { Ionicons } from '@expo/vector-icons';
import { StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts } from '@/constants/Typography';
import { getElapsedMs } from '@/src/lib/calculations';
import { getMilestoneProgress } from '@/src/lib/milestones';
import {
  getMilestoneCategoryColors,
  getMilestoneIcon,
  getStatusLabel,
  getTimeBadge,
} from '@/src/lib/milestoneDisplay';

export default function MilestoneList({ quitDateTime }: { quitDateTime: string }) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];
  const milestones = getMilestoneProgress(quitDateTime);
  const elapsedMs = getElapsedMs(quitDateTime);

  return (
    <View style={styles.list}>
      {milestones.map((m, index) => {
        const category = getMilestoneCategoryColors(index, colors);
        const progressPct = Math.round(m.progress * 100);

        return (
          <View key={m.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.card2 }]}>
            <View style={styles.headerRow}>
              <View style={[styles.iconBadge, { backgroundColor: category.badgeBg }]}>
                <Ionicons name={getMilestoneIcon(m.id)} size={20} color={category.badgeFg} />
              </View>
              <View style={styles.titleCol}>
                <Text style={[styles.title, { color: colors.text, fontFamily: fonts.headingSemiBold }]}>
                  {m.title}
                </Text>
                <Text style={[styles.status, { color: category.statusText }]}>{getStatusLabel(m)}</Text>
              </View>
              <View style={[styles.timeBadge, { backgroundColor: colors.card3 }]}>
                <Text style={[styles.timeBadgeText, { color: colors.muted }]}>
                  {getTimeBadge(m, elapsedMs)}
                </Text>
              </View>
            </View>

            <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
              <View
                style={[
                  styles.progressFill,
                  { backgroundColor: category.barFill, width: `${progressPct}%` },
                ]}
              />
            </View>

            <Text style={[styles.description, { color: colors.muted }]}>{m.description}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 12,
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    gap: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 12,
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleCol: {
    flex: 1,
    gap: 1,
  },
  title: {
    fontSize: 15.5,
  },
  status: {
    fontSize: 12.5,
    fontFamily: fonts.bodySemiBold,
  },
  timeBadge: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  timeBadgeText: {
    fontSize: 11.5,
    fontFamily: fonts.bodySemiBold,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    marginTop: 10,
    marginBottom: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  description: {
    fontSize: 13.5,
    lineHeight: 19,
  },
});
