import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, radius, spacing, categories, CategoryId } from '../constants/theme';

interface CategoryBadgeProps {
  category: CategoryId;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  onPress?: () => void;
  selected?: boolean;
}

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({
  category,
  size = 'md',
  showIcon = true,
  onPress,
  selected = false,
}) => {
  const categoryData = categories[category];
  const categoryColor = categoryData.color;

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return {
          paddingVertical: 4,
          paddingHorizontal: 10,
          fontSize: 12,
          iconSize: 12,
        };
      case 'lg':
        return {
          paddingVertical: 10,
          paddingHorizontal: 16,
          fontSize: 16,
          iconSize: 18,
        };
      default:
        return {
          paddingVertical: 6,
          paddingHorizontal: 12,
          fontSize: 14,
          iconSize: 14,
        };
    }
  };

  const sizeStyles = getSizeStyles();

  // Map icon names to emoji for now (will replace with Lucide icons)
  const iconMap: Record<string, string> = {
    plane: '✈️',
    home: '🏠',
    utensils: '🍽️',
    compass: '🧭',
  };

  const badge = (
    <View
      style={[
        styles.badge,
        {
          paddingVertical: sizeStyles.paddingVertical,
          paddingHorizontal: sizeStyles.paddingHorizontal,
          backgroundColor: selected ? categoryColor : `${categoryColor}15`,
          borderColor: categoryColor,
          borderWidth: selected ? 0 : 1,
        },
      ]}
    >
      {showIcon && (
        <Text style={[styles.icon, { fontSize: sizeStyles.iconSize }]}>
          {iconMap[categoryData.icon]}
        </Text>
      )}
      <Text
        style={[
          styles.label,
          {
            fontSize: sizeStyles.fontSize,
            color: selected ? '#FFFFFF' : categoryColor,
          },
        ]}
      >
        {categoryData.label}
      </Text>
    </View>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => pressed && { opacity: 0.8 }}>
        {badge}
      </Pressable>
    );
  }

  return badge;
};

// Category selector - horizontal list of category badges
interface CategorySelectorProps {
  selected: CategoryId | null;
  onSelect: (category: CategoryId) => void;
  size?: 'sm' | 'md' | 'lg';
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  selected,
  onSelect,
  size = 'md',
}) => {
  const categoryKeys = Object.keys(categories) as CategoryId[];

  return (
    <View style={styles.selectorContainer}>
      {categoryKeys.map((category) => (
        <View key={category} style={styles.badgeWrapper}>
          <CategoryBadge
            category={category}
            size={size}
            selected={selected === category}
            onPress={() => onSelect(category)}
          />
        </View>
      ))}
    </View>
  );
};

// Category total display
interface CategoryTotalProps {
  category: CategoryId;
  total: number;
  perPerson: number;
  itemCount: number;
  onPress?: () => void;
}

export const CategoryTotal: React.FC<CategoryTotalProps> = ({
  category,
  total,
  perPerson,
  itemCount,
  onPress,
}) => {
  const categoryData = categories[category];
  const iconMap: Record<string, string> = {
    plane: '✈️',
    home: '🏠',
    utensils: '🍽️',
    compass: '🧭',
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.totalCard,
        { borderLeftColor: categoryData.color },
        pressed && onPress && { opacity: 0.9 },
      ]}
    >
      <View style={styles.totalHeader}>
        <Text style={styles.totalIcon}>{iconMap[categoryData.icon]}</Text>
        <Text style={styles.totalLabel}>{categoryData.label}</Text>
        <Text style={styles.totalCount}>{itemCount} {itemCount === 1 ? 'item' : 'items'}</Text>
      </View>
      <View style={styles.totalAmounts}>
        <Text style={styles.totalAmount}>${total.toLocaleString()}</Text>
        <Text style={styles.perPersonAmount}>${perPerson.toLocaleString()}/person</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.badge,
  },
  icon: {
    marginRight: spacing.xs,
  },
  label: {
    fontFamily: 'DMSans_500Medium',
  },
  selectorContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  badgeWrapper: {
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  totalCard: {
    backgroundColor: colors.background.card,
    borderRadius: radius.card,
    borderLeftWidth: 4,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  totalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  totalIcon: {
    fontSize: 18,
    marginRight: spacing.sm,
  },
  totalLabel: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text.primary,
  },
  totalCount: {
    fontSize: 13,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.muted,
  },
  totalAmounts: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  totalAmount: {
    fontSize: 24,
    fontFamily: 'DMSans_700Bold',
    color: colors.text.primary,
  },
  perPersonAmount: {
    fontSize: 14,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
  },
});
