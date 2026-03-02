import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
  Share,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { colors, spacing, radius, shadows, categories, CategoryId } from '../../src/constants/theme';
import { Button, CategoryTotal } from '../../src/components';
import { supabase } from '../../src/lib/supabase';
import { useTripsStore } from '../../src/store';
import { TripWithItems, TripItem, TripSummary } from '../../src/types';

export default function TripDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { currentTrip, setCurrentTrip, setLoading } = useTripsStore();
  
  const [loading, setLocalLoading] = useState(true);
  const [sharing, setSharing] = useState(false);

  useEffect(() => {
    if (id) {
      fetchTrip();
    }
  }, [id]);

  const fetchTrip = async () => {
    setLocalLoading(true);
    try {
      // Fetch trip with items
      const { data: trip, error: tripError } = await supabase
        .from('trips')
        .select('*')
        .eq('id', id)
        .single();

      if (tripError) throw tripError;

      const { data: items, error: itemsError } = await supabase
        .from('trip_items')
        .select('*')
        .eq('trip_id', id)
        .order('sort_order');

      if (itemsError) throw itemsError;

      setCurrentTrip({
        ...trip,
        items: items || [],
      });
    } catch (error) {
      console.error('Error fetching trip:', error);
      Alert.alert('Error', 'Failed to load trip');
      router.back();
    } finally {
      setLocalLoading(false);
    }
  };

  const calculateSummary = (): TripSummary | null => {
    if (!currentTrip) return null;

    const items = currentTrip.items || [];
    const peopleCount = currentTrip.people_count;

    // Calculate totals by category
    const categoryTotals = (Object.keys(categories) as CategoryId[]).map((categoryId) => {
      const categoryItems = items.filter((item) => item.category === categoryId);
      const total = categoryItems.reduce((sum, item) => sum + Number(item.price), 0);
      return {
        category: categoryId,
        total,
        perPerson: total / peopleCount,
        itemCount: categoryItems.length,
      };
    }).filter((cat) => cat.itemCount > 0);

    const totalCost = items.reduce((sum, item) => sum + Number(item.price), 0);

    return {
      totalCost,
      perPersonCost: totalCost / peopleCount,
      categoryTotals,
      peopleCount,
    };
  };

  const handleShare = async () => {
    if (!currentTrip) return;

    setSharing(true);
    try {
      // Generate share slug if not exists
      let shareSlug = currentTrip.share_slug;
      
      if (!shareSlug) {
        shareSlug = Math.random().toString(36).substring(2, 8);
        
        const { error } = await supabase
          .from('trips')
          .update({ share_slug: shareSlug, is_published: true })
          .eq('id', currentTrip.id);

        if (error) throw error;
      }

      // Share URL (would be your actual domain)
      const shareUrl = `https://trippitch.app/p/${shareSlug}`;
      
      await Share.share({
        message: `${currentTrip.name}${currentTrip.destination ? ` to ${currentTrip.destination}` : ''}\n\n${currentTrip.pitch || 'Check out this trip!'}\n\n${shareUrl}`,
        url: shareUrl,
        title: currentTrip.name,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    } finally {
      setSharing(false);
    }
  };

  const handleAddExpense = () => {
    // Navigate to add expense screen
    router.push(`/trip/${id}/item/add`);
  };

  const formatDateRange = () => {
    if (!currentTrip?.start_date) return null;
    const start = new Date(currentTrip.start_date);
    const options: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric', year: 'numeric' };
    
    if (!currentTrip.end_date) {
      return start.toLocaleDateString('en-US', options);
    }
    
    const end = new Date(currentTrip.end_date);
    return `${start.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} - ${end.toLocaleDateString('en-US', options)}`;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary.DEFAULT} />
      </View>
    );
  }

  if (!currentTrip) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Trip not found</Text>
      </View>
    );
  }

  const summary = calculateSummary();

  return (
    <>
      <Stack.Screen
        options={{
          title: currentTrip.name,
          headerRight: () => (
            <Pressable onPress={handleShare} style={styles.headerButton}>
              <Text style={styles.headerButtonText}>Share</Text>
            </Pressable>
          ),
        }}
      />

      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        {/* Cover Image */}
        <View style={styles.coverContainer}>
          {currentTrip.cover_image_url ? (
            <Image
              source={{ uri: currentTrip.cover_image_url }}
              style={styles.coverImage}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.coverImage, styles.coverPlaceholder]}>
              <Text style={styles.coverPlaceholderEmoji}>🌴</Text>
            </View>
          )}
        </View>

        {/* Trip Info */}
        <View style={styles.tripInfo}>
          <Text style={styles.tripName}>{currentTrip.name}</Text>
          
          {currentTrip.destination && (
            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>📍</Text>
              <Text style={styles.infoText}>{currentTrip.destination}</Text>
            </View>
          )}

          {formatDateRange() && (
            <View style={styles.infoRow}>
              <Text style={styles.infoIcon}>📅</Text>
              <Text style={styles.infoText}>{formatDateRange()}</Text>
            </View>
          )}

          <View style={styles.infoRow}>
            <Text style={styles.infoIcon}>👥</Text>
            <Text style={styles.infoText}>
              {currentTrip.people_count} {currentTrip.people_count === 1 ? 'person' : 'people'}
            </Text>
          </View>
        </View>

        {/* The Pitch */}
        {currentTrip.pitch && (
          <View style={styles.pitchCard}>
            <Text style={styles.pitchLabel}>The Pitch</Text>
            <Text style={styles.pitchText}>{currentTrip.pitch}</Text>
          </View>
        )}

        {/* Cost Summary */}
        {summary && summary.totalCost > 0 && (
          <View style={styles.summarySection}>
            <View style={styles.totalCard}>
              <View style={styles.totalRow}>
                <View>
                  <Text style={styles.totalLabel}>Total Trip Cost</Text>
                  <Text style={styles.totalAmount}>
                    ${summary.totalCost.toLocaleString()}
                  </Text>
                </View>
                <View style={styles.perPersonBox}>
                  <Text style={styles.perPersonLabel}>Per person</Text>
                  <Text style={styles.perPersonAmount}>
                    ${Math.round(summary.perPersonCost).toLocaleString()}
                  </Text>
                </View>
              </View>
            </View>

            {/* Category Breakdown */}
            <Text style={styles.sectionTitle}>Breakdown</Text>
            {summary.categoryTotals.map((cat) => (
              <CategoryTotal
                key={cat.category}
                category={cat.category}
                total={cat.total}
                perPerson={cat.perPerson}
                itemCount={cat.itemCount}
              />
            ))}
          </View>
        )}

        {/* Empty Expenses State */}
        {(!summary || summary.totalCost === 0) && (
          <View style={styles.emptyExpenses}>
            <Text style={styles.emptyExpensesEmoji}>💰</Text>
            <Text style={styles.emptyExpensesTitle}>No expenses yet</Text>
            <Text style={styles.emptyExpensesText}>
              Add flights, hotels, food, and activities to calculate the total cost
            </Text>
          </View>
        )}

        {/* Add Expense Button */}
        <Button
          title="Add Expense"
          onPress={handleAddExpense}
          variant="outline"
          fullWidth
          style={{ marginTop: spacing.lg, marginBottom: spacing.xl }}
        />

        {/* Share CTA */}
        <View style={styles.shareCta}>
          <Text style={styles.shareCtaTitle}>Ready to pitch?</Text>
          <Text style={styles.shareCtaText}>
            Share this trip with your friends and see who's in!
          </Text>
          <Button
            title={sharing ? 'Generating Link...' : '🔗 Share Trip'}
            onPress={handleShare}
            loading={sharing}
            fullWidth
            size="lg"
            style={{ marginTop: spacing.lg }}
          />
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.surface,
  },
  content: {
    paddingBottom: spacing['3xl'],
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background.surface,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background.surface,
  },
  errorText: {
    fontSize: 16,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
  },
  headerButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  headerButtonText: {
    fontSize: 16,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.primary.DEFAULT,
  },
  // Cover
  coverContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  coverPlaceholder: {
    backgroundColor: colors.primary[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverPlaceholderEmoji: {
    fontSize: 64,
  },
  // Trip Info
  tripInfo: {
    padding: spacing.lg,
  },
  tripName: {
    fontSize: 28,
    fontFamily: 'PlayfairDisplay_700Bold',
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  infoIcon: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  infoText: {
    fontSize: 15,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
  },
  // Pitch
  pitchCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.xl,
    padding: spacing.lg,
    backgroundColor: colors.background.card,
    borderRadius: radius.card,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary.DEFAULT,
    ...shadows.sm,
  },
  pitchLabel: {
    fontSize: 12,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  pitchText: {
    fontSize: 16,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.primary,
    lineHeight: 24,
  },
  // Summary
  summarySection: {
    paddingHorizontal: spacing.lg,
  },
  totalCard: {
    backgroundColor: colors.primary.DEFAULT,
    borderRadius: radius.card,
    padding: spacing.xl,
    marginBottom: spacing.xl,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 14,
    fontFamily: 'DMSans_500Medium',
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 4,
  },
  totalAmount: {
    fontSize: 32,
    fontFamily: 'DMSans_700Bold',
    color: '#FFFFFF',
  },
  perPersonBox: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: radius.input,
    padding: spacing.md,
    alignItems: 'center',
  },
  perPersonLabel: {
    fontSize: 12,
    fontFamily: 'DMSans_400Regular',
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 2,
  },
  perPersonAmount: {
    fontSize: 20,
    fontFamily: 'DMSans_700Bold',
    color: '#FFFFFF',
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  // Empty state
  emptyExpenses: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing['2xl'],
    marginHorizontal: spacing.lg,
    backgroundColor: colors.background.card,
    borderRadius: radius.card,
    ...shadows.sm,
  },
  emptyExpensesEmoji: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyExpensesTitle: {
    fontSize: 18,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  emptyExpensesText: {
    fontSize: 14,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  // Share CTA
  shareCta: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.xl,
    padding: spacing.xl,
    backgroundColor: colors.background.card,
    borderRadius: radius.card,
    alignItems: 'center',
    ...shadows.md,
  },
  shareCtaTitle: {
    fontSize: 20,
    fontFamily: 'PlayfairDisplay_700Bold',
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  shareCtaText: {
    fontSize: 14,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
    textAlign: 'center',
  },
});
