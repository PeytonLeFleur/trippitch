import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Pressable,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, radius, shadows } from '../../src/constants/theme';
import { Button } from '../../src/components';
import { useTripsStore, useAuthStore } from '../../src/store';
import { supabase } from '../../src/lib/supabase';
import { Trip } from '../../src/types';

export default function TripsScreen() {
  const router = useRouter();
  const { trips, setTrips, loading, setLoading } = useTripsStore();
  const { user, session } = useAuthStore();
  const [refreshing, setRefreshing] = useState(false);

  // Fetch trips on mount
  useEffect(() => {
    if (session) {
      fetchTrips();
    }
  }, [session]);

  const fetchTrips = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('trips')
        .select('*')
        .order('created_at', { ascending: false });

      if (data && !error) {
        setTrips(data);
      }
    } catch (error) {
      console.error('Error fetching trips:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTrips();
    setRefreshing(false);
  };

  const handleCreateTrip = () => {
    if (!session) {
      router.push('/auth/sign-in');
      return;
    }
    router.push('/trip/create');
  };

  const handleTripPress = (tripId: string) => {
    router.push(`/trip/${tripId}`);
  };

  // Format date range
  const formatDateRange = (startDate?: string | null, endDate?: string | null) => {
    if (!startDate) return null;
    const start = new Date(startDate);
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    
    if (!endDate) {
      return start.toLocaleDateString('en-US', options);
    }
    
    const end = new Date(endDate);
    if (start.getMonth() === end.getMonth()) {
      return `${start.toLocaleDateString('en-US', options)} - ${end.getDate()}`;
    }
    return `${start.toLocaleDateString('en-US', options)} - ${end.toLocaleDateString('en-US', options)}`;
  };

  const renderTripCard = ({ item }: { item: Trip }) => (
    <Pressable
      onPress={() => handleTripPress(item.id)}
      style={({ pressed }) => [
        styles.tripCard,
        pressed && { opacity: 0.95, transform: [{ scale: 0.99 }] },
      ]}
    >
      {/* Cover Image */}
      <View style={styles.coverContainer}>
        {item.cover_image_url ? (
          <Image
            source={{ uri: item.cover_image_url }}
            style={styles.coverImage}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.coverImage, styles.coverPlaceholder]}>
            <Text style={styles.placeholderEmoji}>🌴</Text>
          </View>
        )}
        
        {/* Favorite button - Airbnb style */}
        <View style={styles.favoriteButton}>
          <Text style={styles.favoriteIcon}>♡</Text>
        </View>
      </View>

      {/* Content */}
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.tripName} numberOfLines={1}>
            {item.name}
          </Text>
          {item.destination && (
            <Text style={styles.destination} numberOfLines={1}>
              📍 {item.destination}
            </Text>
          )}
        </View>

        {/* Date */}
        {item.start_date && (
          <Text style={styles.dateRange}>
            {formatDateRange(item.start_date, item.end_date)}
          </Text>
        )}

        {/* People count */}
        <Text style={styles.peopleCount}>
          {item.people_count} {item.people_count === 1 ? 'person' : 'people'}
        </Text>

        {/* Share status */}
        {item.is_published && (
          <View style={styles.shareStatus}>
            <Text style={styles.shareStatusText}>🔗 Shared</Text>
          </View>
        )}
      </View>
    </Pressable>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>🗺️</Text>
      <Text style={styles.emptyTitle}>No trips yet</Text>
      <Text style={styles.emptySubtitle}>
        Create your first trip and start pitching adventures to your friends!
      </Text>
      <Button
        title="Create Your First Trip"
        onPress={handleCreateTrip}
        size="lg"
        style={{ marginTop: spacing.xl }}
      />
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Your Adventures</Text>
      <Text style={styles.headerSubtitle}>
        Plan trips, split costs, pitch to friends
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={trips}
        renderItem={renderTripCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContent,
          trips.length === 0 && styles.emptyListContent,
        ]}
        ListHeaderComponent={trips.length > 0 ? renderHeader : null}
        ListEmptyComponent={renderEmptyState}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary.DEFAULT}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      {/* FAB - Create trip */}
      {trips.length > 0 && (
        <Pressable
          onPress={handleCreateTrip}
          style={({ pressed }) => [
            styles.fab,
            pressed && { transform: [{ scale: 0.95 }] },
          ]}
        >
          <Text style={styles.fabIcon}>+</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.surface,
  },
  listContent: {
    padding: spacing.lg,
  },
  emptyListContent: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    marginBottom: spacing.xl,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: 'PlayfairDisplay_700Bold',
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: 15,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
  },
  // Trip Card - Airbnb style
  tripCard: {
    backgroundColor: colors.background.card,
    borderRadius: radius.card,
    marginBottom: spacing.xl,
    ...shadows.md,
  },
  coverContainer: {
    position: 'relative',
    width: '100%',
    aspectRatio: 16 / 10,
    borderTopLeftRadius: radius.card,
    borderTopRightRadius: radius.card,
    overflow: 'hidden',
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
  placeholderEmoji: {
    fontSize: 48,
  },
  favoriteButton: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteIcon: {
    fontSize: 20,
    color: colors.text.primary,
  },
  cardContent: {
    padding: spacing.lg,
  },
  cardHeader: {
    marginBottom: spacing.xs,
  },
  tripName: {
    fontSize: 18,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text.primary,
    marginBottom: 4,
  },
  destination: {
    fontSize: 14,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
  },
  dateRange: {
    fontSize: 14,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.muted,
    marginTop: spacing.sm,
  },
  peopleCount: {
    fontSize: 13,
    fontFamily: 'DMSans_500Medium',
    color: colors.text.secondary,
    marginTop: spacing.xs,
  },
  shareStatus: {
    marginTop: spacing.sm,
  },
  shareStatusText: {
    fontSize: 13,
    fontFamily: 'DMSans_500Medium',
    color: colors.primary.DEFAULT,
  },
  // Empty state
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: spacing['3xl'],
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    fontSize: 24,
    fontFamily: 'PlayfairDisplay_700Bold',
    color: colors.text.primary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  // FAB
  fab: {
    position: 'absolute',
    bottom: spacing.xl,
    right: spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary.DEFAULT,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.lg,
  },
  fabIcon: {
    fontSize: 32,
    color: '#FFFFFF',
    marginTop: -2,
  },
});
