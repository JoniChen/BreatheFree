import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, TextInput } from 'react-native';

import { Text, View } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import Colors from '@/constants/Colors';
import { fonts } from '@/constants/Typography';
import { QuitProfile } from '@/src/types';

type Props = {
  initial?: Partial<QuitProfile>;
  submitLabel: string;
  onSubmit: (profile: QuitProfile) => void;
  showPackSize?: boolean;
};

export default function ProfileForm({ initial, submitLabel, onSubmit, showPackSize = true }: Props) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme];

  const [name, setName] = useState(initial?.name ?? '');
  const [quitDateTime, setQuitDateTime] = useState(
    initial?.quitDateTime ? new Date(initial.quitDateTime) : new Date()
  );
  const [cigsPerDay, setCigsPerDay] = useState(initial?.cigsPerDay?.toString() ?? '');
  const [cigsPerPack, setCigsPerPack] = useState(initial?.cigsPerPack?.toString() ?? '20');
  const [pricePerPackILS, setPricePerPackILS] = useState(
    initial?.pricePerPackILS?.toString() ?? ''
  );
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const cigsPerDayNum = Number(cigsPerDay);
  const cigsPerPackNum = Number(cigsPerPack);
  const priceNum = Number(pricePerPackILS);

  const isValid =
    cigsPerDay.length > 0 &&
    cigsPerPackNum > 0 &&
    priceNum > 0 &&
    cigsPerDayNum > 0 &&
    quitDateTime.getTime() <= Date.now();

  const handleSubmit = () => {
    if (!isValid) return;
    onSubmit({
      name: name.trim() || undefined,
      quitDateTime: quitDateTime.toISOString(),
      cigsPerDay: cigsPerDayNum,
      cigsPerPack: cigsPerPackNum,
      pricePerPackILS: priceNum,
    });
  };

  const fieldWrap = [styles.fieldWrap, { borderColor: colors.border, backgroundColor: colors.card2 }];

  return (
    <View style={styles.container}>
      <View style={styles.field}>
        <Text style={[styles.label, { color: colors.muted }]}>What should we call you?</Text>
        <View style={fieldWrap}>
          <Ionicons name="person-outline" size={18} color={colors.muted} />
          <TextInput
            style={[styles.input, { color: colors.text }]}
            placeholder="Your name"
            placeholderTextColor={colors.muted}
            value={name}
            onChangeText={setName}
          />
        </View>
      </View>

      <View style={styles.field}>
        <Text style={[styles.label, { color: colors.muted }]}>When did you quit?</Text>
        <View style={styles.row}>
          <Pressable
            style={[styles.pickerButton, { borderColor: colors.border, backgroundColor: colors.card2 }]}
            onPress={() => setShowDatePicker(true)}>
            <Ionicons name="calendar-outline" size={16} color={colors.muted} />
            <Text style={{ color: colors.text }}>{quitDateTime.toLocaleDateString()}</Text>
          </Pressable>
          <Pressable
            style={[styles.pickerButton, { borderColor: colors.border, backgroundColor: colors.card2 }]}
            onPress={() => setShowTimePicker(true)}>
            <Ionicons name="time-outline" size={16} color={colors.muted} />
            <Text style={{ color: colors.text }}>
              {quitDateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </Pressable>
        </View>
        {showDatePicker && (
          <DateTimePicker
            value={quitDateTime}
            mode="date"
            maximumDate={new Date()}
            display={Platform.OS === 'ios' ? 'inline' : 'default'}
            onChange={(_event, selected) => {
              setShowDatePicker(Platform.OS === 'ios');
              if (selected) {
                const next = new Date(quitDateTime);
                next.setFullYear(selected.getFullYear(), selected.getMonth(), selected.getDate());
                setQuitDateTime(next);
              }
            }}
          />
        )}
        {showTimePicker && (
          <DateTimePicker
            value={quitDateTime}
            mode="time"
            display="default"
            onChange={(_event, selected) => {
              setShowTimePicker(false);
              if (selected) {
                const next = new Date(quitDateTime);
                next.setHours(selected.getHours(), selected.getMinutes());
                setQuitDateTime(next);
              }
            }}
          />
        )}
      </View>

      <View style={styles.field}>
        <Text style={[styles.label, { color: colors.muted }]}>Cigarettes per day (before quitting)</Text>
        <View style={fieldWrap}>
          <Ionicons name="flame-outline" size={18} color={colors.muted} />
          <TextInput
            style={[styles.input, { color: colors.text }]}
            keyboardType="number-pad"
            placeholder="e.g. 20"
            placeholderTextColor={colors.muted}
            value={cigsPerDay}
            onChangeText={setCigsPerDay}
          />
        </View>
      </View>

      {showPackSize && (
        <View style={styles.field}>
          <Text style={[styles.label, { color: colors.muted }]}>Cigarettes per pack</Text>
          <View style={fieldWrap}>
            <Ionicons name="albums-outline" size={18} color={colors.muted} />
            <TextInput
              style={[styles.input, { color: colors.text }]}
              keyboardType="number-pad"
              placeholder="e.g. 20"
              placeholderTextColor={colors.muted}
              value={cigsPerPack}
              onChangeText={setCigsPerPack}
            />
          </View>
        </View>
      )}

      <View style={styles.field}>
        <Text style={[styles.label, { color: colors.muted }]}>Price per pack (₪)</Text>
        <View style={fieldWrap}>
          <Ionicons name="cash-outline" size={18} color={colors.muted} />
          <TextInput
            style={[styles.input, { color: colors.text }]}
            keyboardType="decimal-pad"
            placeholder="e.g. 35"
            placeholderTextColor={colors.muted}
            value={pricePerPackILS}
            onChangeText={setPricePerPackILS}
          />
        </View>
      </View>

      <View style={[styles.submitDivider, { borderTopColor: colors.border }]}>
        <Pressable
          style={[styles.submitButton, { backgroundColor: isValid ? colors.primary : colors.border }]}
          disabled={!isValid}
          onPress={handleSubmit}>
          <Text
            style={[
              styles.submitLabel,
              { color: isValid ? colors.onPrimary : colors.muted, fontFamily: fonts.bodySemiBold },
            ]}>
            {submitLabel}
          </Text>
          <Ionicons name="arrow-forward" size={18} color={isValid ? colors.onPrimary : colors.muted} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 20,
  },
  field: {
    gap: 8,
  },
  label: {
    fontSize: 13.5,
    fontFamily: fonts.bodySemiBold,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  pickerButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  fieldWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
  },
  input: {
    flex: 1,
    paddingVertical: 13,
    fontSize: 16,
    fontFamily: fonts.body,
  },
  submitDivider: {
    borderTopWidth: 1,
    paddingTop: 20,
    marginTop: 4,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 999,
    paddingVertical: 16,
  },
  submitLabel: {
    fontSize: 16,
  },
});
