import React from 'react';
import { View, StyleSheet, ViewStyle, Pressable } from 'react-native';
import { colors, radius, shadows, spacing } from '../constants/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  variant = 'default',
  padding = 'md',
}) => {
  const getCardStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      backgroundColor: colors.background.card,
      borderRadius: radius.card,
      overflow: 'hidden',
    };

    // Padding styles
    const paddingStyles: Record<string, ViewStyle> = {
      none: {},
      sm: { padding: spacing.sm },
      md: { padding: spacing.lg },
      lg: { padding: spacing.xl },
    };

    // Variant styles
    const variantStyles: Record<string, ViewStyle> = {
      default: {},
      elevated: shadows.md,
      outlined: {
        borderWidth: 1,
        borderColor: colors.border,
      },
    };

    return {
      ...baseStyle,
      ...paddingStyles[padding],
      ...variantStyles[variant],
    };
  };

  const cardStyle = getCardStyle();

  if (onPress) {
    return (
      <Pressable
        style={({ pressed }) => [
          cardStyle,
          style,
          pressed && { opacity: 0.9 },
        ]}
        onPress={onPress}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={[cardStyle, style]}>{children}</View>;
};

// Trip Card - Airbnb style listing card
interface TripCardProps {
  coverImage?: string | null;
  title: string;
  destination?: string | null;
  dateRange?: string;
  totalCost: number;
  perPersonCost: number;
  peopleCount: number;
  onPress: () => void;
}

export const TripCard: React.FC<TripCardProps> = ({
  coverImage,
  title,
  destination,
  dateRange,
  totalCost,
  perPersonCost,
  peopleCount,
  onPress,
}) => {
  return (
    <Card onPress={onPress} variant="elevated" padding="none" style={styles.tripCard}>
      {/* Cover Image */}
      <View style={styles.coverImageContainer}>
        {coverImage ? (
          <View style={[styles.coverImage, { backgroundColor: colors.primary[100] }]}>
            {/* Image component would go here */}
          </View>
        ) : (
          <View style={[styles.coverImage, styles.coverPlaceholder]}>
            {/* Placeholder */}
          </View>
        )}
      </View>

      {/* Content */}
      <View style={styles.tripCardContent}>
        <View style={styles.tripCardHeader}>
          <View style={{ flex: 1 }}>
            <Text style={styles.tripTitle}>{title}</Text>
            {destination && (
              <Text style={styles.tripDestination}>{destination}</Text>
            )}
          </View>
        </View>

        {dateRange && (
          <Text style={styles.tripDate}>{dateRange}</Text>
        )}

        <View style={styles.tripCostRow}>
          <Text style={styles.tripTotal}>
            ${totalCost.toLocaleString()}
          </Text>
          <Text style={styles.tripPerPerson}>
            ${perPersonCost.toLocaleString()}/person · {peopleCount} {peopleCount === 1 ? 'person' : 'people'}
          </Text>
        </View>
      </View>
    </Card>
  );
};

import { Text } from 'react-native';

const styles = StyleSheet.create({
  tripCard: {
    marginBottom: spacing.lg,
  },
  coverImageContainer: {
    width: '100%',
    aspectRatio: 16 / 10,
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  coverPlaceholder: {
    backgroundColor: colors.primary[100],
  },
  tripCardContent: {
    padding: spacing.lg,
  },
  tripCardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.xs,
  },
  tripTitle: {
    fontSize: 18,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text.primary,
    marginBottom: 2,
  },
  tripDestination: {
    fontSize: 14,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
  },
  tripDate: {
    fontSize: 13,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.muted,
    marginBottom: spacing.sm,
  },
  tripCostRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  tripTotal: {
    fontSize: 20,
    fontFamily: 'DMSans_700Bold',
    color: colors.text.primary,
  },
  tripPerPerson: {
    fontSize: 13,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
  },
});
