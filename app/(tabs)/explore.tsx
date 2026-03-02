import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, spacing } from '../../src/constants/theme';

export default function ExploreScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.subtitle}>
          Discover trip ideas and get inspired
        </Text>
      </View>

      {/* Placeholder content */}
      <View style={styles.comingSoon}>
        <Text style={styles.comingSoonEmoji}>🌍</Text>
        <Text style={styles.comingSoonTitle}>Coming Soon</Text>
        <Text style={styles.comingSoonText}>
          Explore popular destinations, trip templates, and shared trips from the community.
        </Text>
      </View>

      {/* Quick inspiration cards */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Ideas</Text>
        
        <View style={styles.ideaGrid}>
          {[
            { emoji: '🏖️', title: 'Beach Getaway', subtitle: '3-5 days' },
            { emoji: '🏔️', title: 'Mountain Trek', subtitle: '4-7 days' },
            { emoji: '🏙️', title: 'City Break', subtitle: '2-4 days' },
            { emoji: '🎿', title: 'Ski Trip', subtitle: '5-7 days' },
          ].map((idea, index) => (
            <View key={index} style={styles.ideaCard}>
              <Text style={styles.ideaEmoji}>{idea.emoji}</Text>
              <Text style={styles.ideaTitle}>{idea.title}</Text>
              <Text style={styles.ideaSubtitle}>{idea.subtitle}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.surface,
  },
  content: {
    padding: spacing.lg,
  },
  header: {
    marginBottom: spacing['2xl'],
  },
  title: {
    fontSize: 28,
    fontFamily: 'PlayfairDisplay_700Bold',
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 15,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
  },
  comingSoon: {
    backgroundColor: colors.background.card,
    borderRadius: 20,
    padding: spacing['2xl'],
    alignItems: 'center',
    marginBottom: spacing['2xl'],
  },
  comingSoonEmoji: {
    fontSize: 48,
    marginBottom: spacing.lg,
  },
  comingSoonTitle: {
    fontSize: 20,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  comingSoonText: {
    fontSize: 15,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  section: {
    marginBottom: spacing['2xl'],
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text.primary,
    marginBottom: spacing.lg,
  },
  ideaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.sm / 2,
  },
  ideaCard: {
    width: '50%',
    paddingHorizontal: spacing.sm / 2,
    marginBottom: spacing.md,
  },
  ideaEmoji: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  ideaTitle: {
    fontSize: 16,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text.primary,
    marginBottom: 2,
  },
  ideaSubtitle: {
    fontSize: 13,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.muted,
  },
});
