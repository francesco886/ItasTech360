import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { Car, Heart, Home, TrendingUp, Shield, Zap } from 'lucide-react-native';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome to InsurTech360</Text>
        <Text style={styles.subtitle}>Your intelligent insurance companion</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>3</Text>
          <Text style={styles.statLabel}>Active Policies</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>€2.4K</Text>
          <Text style={styles.statLabel}>Saved This Year</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <Link href="/claims/capture" asChild>
        <TouchableOpacity style={[styles.actionCard, styles.claimsCard]}>
          <View style={styles.actionIcon}>
            <Car color="#fff" size={32} />
          </View>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>File New Claim</Text>
            <Text style={styles.actionDescription}>
              Capture damage and get instant assessment
            </Text>
          </View>
          <View style={styles.actionBadge}>
            <Zap color="#fbbf24" size={20} />
            <Text style={styles.actionBadgeText}>15 min</Text>
          </View>
        </TouchableOpacity>
      </Link>

      <Link href="/life" asChild>
        <TouchableOpacity style={[styles.actionCard, styles.lifeCard]}>
          <View style={[styles.actionIcon, styles.lifeIcon]}>
            <Heart color="#fff" size={32} />
          </View>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Check Life Score</Text>
            <Text style={styles.actionDescription}>
              View your health metrics and premium adjustments
            </Text>
          </View>
          <View style={[styles.actionBadge, styles.lifeBadge]}>
            <TrendingUp color="#10b981" size={20} />
            <Text style={styles.actionBadgeText}>+12%</Text>
          </View>
        </TouchableOpacity>
      </Link>

      <Link href="/property" asChild>
        <TouchableOpacity style={[styles.actionCard, styles.propertyCard]}>
          <View style={[styles.actionIcon, styles.propertyIcon]}>
            <Home color="#fff" size={32} />
          </View>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Monitor Home</Text>
            <Text style={styles.actionDescription}>
              View sensor status and recent alerts
            </Text>
          </View>
          <View style={[styles.actionBadge, styles.propertyBadge]}>
            <Shield color="#2563eb" size={20} />
            <Text style={styles.actionBadgeText}>All Good</Text>
          </View>
        </TouchableOpacity>
      </Link>

      <View style={styles.recentActivity}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.activityItem}>
          <View style={styles.activityDot} />
          <View>
            <Text style={styles.activityText}>Claim #CL-2024-001 approved</Text>
            <Text style={styles.activityTime}>2 hours ago</Text>
          </View>
        </View>
        <View style={styles.activityItem}>
          <View style={[styles.activityDot, styles.activityDotPurple]} />
          <View>
            <Text style={styles.activityText}>Life Score updated: 87/100</Text>
            <Text style={styles.activityTime}>Yesterday</Text>
          </View>
        </View>
        <View style={styles.activityItem}>
          <View style={[styles.activityDot, styles.activityDotGreen]} />
          <View>
            <Text style={styles.activityText}>Water sensor battery low</Text>
            <Text style={styles.activityTime}>3 days ago</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    padding: 24,
    paddingTop: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 24,
    marginBottom: 12,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  claimsCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#2563eb',
  },
  lifeCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#9333ea',
  },
  propertyCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#10b981',
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  lifeIcon: {
    backgroundColor: '#9333ea',
  },
  propertyIcon: {
    backgroundColor: '#10b981',
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: 14,
    color: '#6b7280',
  },
  actionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef3c7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  lifeBadge: {
    backgroundColor: '#d1fae5',
  },
  propertyBadge: {
    backgroundColor: '#dbeafe',
  },
  actionBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#111827',
  },
  recentActivity: {
    padding: 24,
    paddingTop: 32,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2563eb',
  },
  activityDotPurple: {
    backgroundColor: '#9333ea',
  },
  activityDotGreen: {
    backgroundColor: '#10b981',
  },
  activityText: {
    fontSize: 14,
    color: '#111827',
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 12,
    color: '#9ca3af',
  },
});
