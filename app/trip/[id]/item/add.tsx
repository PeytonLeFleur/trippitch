import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { colors, spacing, radius, categories, CategoryId } from '../../../../src/constants/theme';
import { Button, Input, TextArea, CategorySelector } from '../../../../src/components';
import { supabase } from '../../../../src/lib/supabase';
import { useTripsStore } from '../../../../src/store';

export default function AddExpenseScreen() {
  const { id: tripId } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addTripItem } = useTripsStore();

  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState<CategoryId | null>(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [notes, setNotes] = useState('');

  const handleSave = async () => {
    // Validation
    if (!category) {
      Alert.alert('Error', 'Please select a category');
      return;
    }
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a name');
      return;
    }
    if (!price || isNaN(parseFloat(price)) || parseFloat(price) < 0) {
      Alert.alert('Error', 'Please enter a valid price');
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('trip_items')
        .insert({
          trip_id: tripId,
          category,
          name: name.trim(),
          price: parseFloat(price),
          notes: notes.trim() || null,
        })
        .select()
        .single();

      if (error) throw error;

      if (data) {
        addTripItem(data);
        router.back();
      }
    } catch (error) {
      console.error('Error adding expense:', error);
      Alert.alert('Error', 'Failed to add expense. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Get placeholder based on category
  const getPlaceholder = () => {
    if (!category) return 'e.g., Flight to Paris';
    switch (category) {
      case 'transport':
        return 'e.g., Round-trip flights, Rental car';
      case 'stay':
        return 'e.g., Airbnb downtown, Hotel night';
      case 'food':
        return 'e.g., Restaurant dinners, Groceries';
      case 'activities':
        return 'e.g., Museum tickets, Tour guide';
      default:
        return 'e.g., Expense name';
    }
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Add Expense',
          presentation: 'modal',
        }}
      />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {/* Category Selection */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>What type of expense?</Text>
            <CategorySelector
              selected={category}
              onSelect={setCategory}
              size="lg"
            />
          </View>

          {/* Expense Details */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Details</Text>

            <Input
              label="Name"
              placeholder={getPlaceholder()}
              value={name}
              onChangeText={setName}
            />

            <Input
              label="Price ($)"
              placeholder="0.00"
              value={price}
              onChangeText={setPrice}
              keyboardType="decimal-pad"
              leftIcon={<Text style={styles.currencyIcon}>$</Text>}
            />

            <TextArea
              label="Notes (optional)"
              placeholder="Any additional details..."
              value={notes}
              onChangeText={setNotes}
              rows={3}
            />
          </View>

          {/* Quick Add Suggestions */}
          {category && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Quick Add</Text>
              <View style={styles.suggestions}>
                {getSuggestions(category).map((suggestion, index) => (
                  <Button
                    key={index}
                    title={suggestion.name}
                    variant="outline"
                    size="sm"
                    onPress={() => {
                      setName(suggestion.name);
                      if (suggestion.price) {
                        setPrice(suggestion.price.toString());
                      }
                    }}
                    style={styles.suggestionButton}
                  />
                ))}
              </View>
            </View>
          )}
        </ScrollView>

        {/* Bottom Action */}
        <View style={styles.bottomAction}>
          <View style={styles.pricePreview}>
            <Text style={styles.pricePreviewLabel}>Amount</Text>
            <Text style={styles.pricePreviewValue}>
              ${price ? parseFloat(price).toLocaleString() : '0.00'}
            </Text>
          </View>
          <Button
            title="Add Expense"
            onPress={handleSave}
            loading={loading}
            disabled={!category || !name.trim() || !price}
            size="lg"
            style={{ flex: 1 }}
          />
        </View>
      </KeyboardAvoidingView>
    </>
  );
}

// Suggestions for each category
function getSuggestions(category: CategoryId) {
  const suggestions: Record<CategoryId, { name: string; price?: number }[]> = {
    transport: [
      { name: 'Flights', price: 400 },
      { name: 'Rental Car', price: 200 },
      { name: 'Uber/Taxi', price: 50 },
      { name: 'Train Tickets', price: 80 },
      { name: 'Gas', price: 60 },
    ],
    stay: [
      { name: 'Airbnb', price: 150 },
      { name: 'Hotel', price: 200 },
      { name: 'Hostel', price: 50 },
      { name: 'Camping', price: 30 },
    ],
    food: [
      { name: 'Restaurants', price: 100 },
      { name: 'Groceries', price: 50 },
      { name: 'Coffee & Snacks', price: 30 },
      { name: 'Alcohol', price: 40 },
    ],
    activities: [
      { name: 'Museums', price: 25 },
      { name: 'Tours', price: 60 },
      { name: 'Adventure Sports', price: 100 },
      { name: 'Tickets/Events', price: 50 },
      { name: 'Souvenirs', price: 30 },
    ],
  };

  return suggestions[category] || [];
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
    paddingBottom: 120,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  currencyIcon: {
    fontSize: 18,
    fontFamily: 'DMSans_500Medium',
    color: colors.text.secondary,
  },
  suggestions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  suggestionButton: {
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  bottomAction: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.background.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.lg,
  },
  pricePreview: {
    alignItems: 'flex-start',
  },
  pricePreviewLabel: {
    fontSize: 12,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.muted,
    marginBottom: 2,
  },
  pricePreviewValue: {
    fontSize: 24,
    fontFamily: 'DMSans_700Bold',
    color: colors.text.primary,
  },
});
