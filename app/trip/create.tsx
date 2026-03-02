import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, radius } from '../../src/constants/theme';
import { Button, Input, TextArea } from '../../src/components';
import { supabase } from '../../src/lib/supabase';
import { useTripsStore, useAuthStore } from '../../src/store';

export default function CreateTripScreen() {
  const router = useRouter();
  const { addTrip } = useTripsStore();
  const { user } = useAuthStore();
  
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [destination, setDestination] = useState('');
  const [pitch, setPitch] = useState('');
  const [peopleCount, setPeopleCount] = useState(2);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleCreate = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a trip name');
      return;
    }

    if (!user) {
      Alert.alert('Error', 'Please sign in to create a trip');
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('trips')
        .insert({
          user_id: user.id,
          name: name.trim(),
          destination: destination.trim() || null,
          pitch: pitch.trim() || null,
          people_count: peopleCount,
          start_date: startDate || null,
          end_date: endDate || null,
        })
        .select()
        .single();

      if (error) throw error;

      if (data) {
        addTrip(data);
        router.replace(`/trip/${data.id}`);
      }
    } catch (error) {
      console.error('Error creating trip:', error);
      Alert.alert('Error', 'Failed to create trip. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerEmoji}>✈️</Text>
          <Text style={styles.headerTitle}>Plan Your Trip</Text>
          <Text style={styles.headerSubtitle}>
            Create a trip, add expenses, and pitch it to your friends
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Input
            label="Trip Name *"
            placeholder="Weekend in Paris"
            value={name}
            onChangeText={setName}
            autoFocus
          />

          <Input
            label="Destination"
            placeholder="Paris, France"
            value={destination}
            onChangeText={setDestination}
          />

          {/* People Count Selector */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>How many people?</Text>
            <View style={styles.peopleSelector}>
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <Pressable
                  key={num}
                  onPress={() => setPeopleCount(num)}
                  style={[
                    styles.peopleOption,
                    peopleCount === num && styles.peopleOptionSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.peopleOptionText,
                      peopleCount === num && styles.peopleOptionTextSelected,
                    ]}
                  >
                    {num}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Date inputs - simplified for now */}
          <View style={styles.dateRow}>
            <View style={styles.dateField}>
              <Input
                label="Start Date"
                placeholder="YYYY-MM-DD"
                value={startDate}
                onChangeText={setStartDate}
              />
            </View>
            <View style={styles.dateField}>
              <Input
                label="End Date"
                placeholder="YYYY-MM-DD"
                value={endDate}
                onChangeText={setEndDate}
              />
            </View>
          </View>

          <TextArea
            label="The Pitch"
            placeholder="Convince your friends to join! What makes this trip special?"
            value={pitch}
            onChangeText={setPitch}
            rows={4}
          />
        </View>

        {/* Tips */}
        <View style={styles.tips}>
          <Text style={styles.tipsTitle}>💡 Tips</Text>
          <Text style={styles.tipsText}>
            • Add expenses after creating to calculate per-person costs{'\n'}
            • A good pitch helps friends say "yes!"{'\n'}
            • You can always edit details later
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Action */}
      <View style={styles.bottomAction}>
        <Button
          title="Create Trip"
          onPress={handleCreate}
          loading={loading}
          fullWidth
          size="lg"
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.surface,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing['2xl'],
  },
  headerEmoji: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'PlayfairDisplay_700Bold',
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: 15,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
    textAlign: 'center',
    maxWidth: 280,
  },
  form: {
    marginBottom: spacing.xl,
  },
  fieldGroup: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: 14,
    fontFamily: 'DMSans_500Medium',
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  peopleSelector: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  peopleOption: {
    flex: 1,
    aspectRatio: 1,
    maxWidth: 48,
    borderRadius: radius.input,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.background.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  peopleOptionSelected: {
    borderColor: colors.primary.DEFAULT,
    backgroundColor: colors.primary.DEFAULT,
  },
  peopleOptionText: {
    fontSize: 18,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text.primary,
  },
  peopleOptionTextSelected: {
    color: '#FFFFFF',
  },
  dateRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  dateField: {
    flex: 1,
  },
  tips: {
    backgroundColor: colors.primary[50],
    borderRadius: radius.card,
    padding: spacing.lg,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary.DEFAULT,
  },
  tipsTitle: {
    fontSize: 16,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  tipsText: {
    fontSize: 14,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
    lineHeight: 22,
  },
  bottomAction: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
    backgroundColor: colors.background.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
