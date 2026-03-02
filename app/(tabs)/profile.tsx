import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, radius, shadows } from '../../src/constants/theme';
import { Button } from '../../src/components';
import { useAuthStore } from '../../src/store';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, session, signOut } = useAuthStore();

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await signOut();
          },
        },
      ]
    );
  };

  const handleSignIn = () => {
    router.push('/auth/sign-in');
  };

  // Signed out state
  if (!session) {
    return (
      <View style={styles.container}>
        <View style={styles.signedOutContent}>
          <Text style={styles.signedOutEmoji}>👤</Text>
          <Text style={styles.signedOutTitle}>Sign in to TripPitch</Text>
          <Text style={styles.signedOutSubtitle}>
            Create and share trips with your friends
          </Text>
          <Button
            title="Sign In"
            onPress={handleSignIn}
            size="lg"
            style={{ marginTop: spacing.xl, width: '100%' }}
          />
          <Pressable
            onPress={() => router.push('/auth/sign-up')}
            style={styles.signUpLink}
          >
            <Text style={styles.signUpText}>
              Don't have an account? <Text style={styles.signUpTextBold}>Sign up</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  // Signed in state
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.display_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || '?'}
          </Text>
        </View>
        <Text style={styles.displayName}>
          {user?.display_name || 'TripPitch User'}
        </Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Trips</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Shared</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Friends</Text>
        </View>
      </View>

      {/* Menu Items */}
      <View style={styles.menuSection}>
        <Text style={styles.menuSectionTitle}>Settings</Text>
        
        {[
          { icon: '👤', label: 'Edit Profile', onPress: () => {} },
          { icon: '🔔', label: 'Notifications', onPress: () => {} },
          { icon: '🎨', label: 'Appearance', onPress: () => {} },
          { icon: '❓', label: 'Help & Support', onPress: () => {} },
          { icon: '📄', label: 'Terms & Privacy', onPress: () => {} },
        ].map((item, index) => (
          <Pressable
            key={index}
            onPress={item.onPress}
            style={({ pressed }) => [
              styles.menuItem,
              pressed && { backgroundColor: colors.background.muted },
            ]}
          >
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Text style={styles.menuChevron}>›</Text>
          </Pressable>
        ))}
      </View>

      {/* Sign Out */}
      <Button
        title="Sign Out"
        onPress={handleSignOut}
        variant="outline"
        fullWidth
        style={{ marginTop: spacing.xl }}
      />

      {/* App version */}
      <Text style={styles.version}>TripPitch v1.0.0</Text>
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
  // Signed out state
  signedOutContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing['2xl'],
  },
  signedOutEmoji: {
    fontSize: 64,
    marginBottom: spacing.lg,
  },
  signedOutTitle: {
    fontSize: 24,
    fontFamily: 'PlayfairDisplay_700Bold',
    color: colors.text.primary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  signedOutSubtitle: {
    fontSize: 16,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
    textAlign: 'center',
  },
  signUpLink: {
    marginTop: spacing.xl,
    padding: spacing.md,
  },
  signUpText: {
    fontSize: 15,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
  },
  signUpTextBold: {
    fontFamily: 'DMSans_600SemiBold',
    color: colors.primary.DEFAULT,
  },
  // Profile header
  profileHeader: {
    alignItems: 'center',
    marginBottom: spacing['2xl'],
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary.DEFAULT,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  avatarText: {
    fontSize: 32,
    fontFamily: 'DMSans_700Bold',
    color: '#FFFFFF',
  },
  displayName: {
    fontSize: 22,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text.primary,
    marginBottom: 4,
  },
  email: {
    fontSize: 15,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
  },
  // Stats
  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.background.card,
    borderRadius: radius.card,
    padding: spacing.lg,
    marginBottom: spacing['2xl'],
    ...shadows.sm,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontFamily: 'DMSans_700Bold',
    color: colors.text.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.secondary,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.border,
    marginVertical: 4,
  },
  // Menu
  menuSection: {
    backgroundColor: colors.background.card,
    borderRadius: radius.card,
    overflow: 'hidden',
    ...shadows.sm,
  },
  menuSectionTitle: {
    fontSize: 13,
    fontFamily: 'DMSans_600SemiBold',
    color: colors.text.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    padding: spacing.lg,
    paddingBottom: spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  menuIcon: {
    fontSize: 20,
    marginRight: spacing.md,
  },
  menuLabel: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.primary,
  },
  menuChevron: {
    fontSize: 20,
    color: colors.text.muted,
  },
  // Version
  version: {
    fontSize: 13,
    fontFamily: 'DMSans_400Regular',
    color: colors.text.muted,
    textAlign: 'center',
    marginTop: spacing['2xl'],
    marginBottom: spacing.xl,
  },
});
