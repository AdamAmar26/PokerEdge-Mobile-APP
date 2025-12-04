import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text style={styles.title}>About PokerEdge</Text>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What is PokerEdge?</Text>
          <Text style={styles.text}>
            PokerEdge is a mobile application designed to calculate your win probability in Texas Hold'em poker. 
            Using Monte Carlo simulations, the app estimates your win rate against one or more opponents based on 
            your hole cards and the community cards revealed on the board.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Features</Text>
          <Text style={styles.text}>
            • Real-time probability calculations{'\n'}
            • Support for up to 7 opponents{'\n'}
            • Secure random number generation{'\n'}
            • Complete offline functionality{'\n'}
            • Privacy-focused design{'\n'}
            • Fast Monte Carlo simulations
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How to Use</Text>
          <Text style={styles.text}>
            1. Select your two hole cards{'\n'}
            2. Choose the number of opponents{'\n'}
            3. Add community cards as they are revealed{'\n'}
            4. View your real-time win probability{'\n'}
            5. Use the insights to make informed decisions
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Privacy & Security</Text>
          <Text style={styles.text}>
            PokerEdge runs entirely on-device with no internet connection required. 
            Your card selections and results never leave your device, ensuring complete privacy 
            and protection of your strategic information.
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.version}>Version 1.0.0</Text>
          <Text style={styles.copyright}>© 2025 PokerEdge</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F4C3A',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 32,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#22C55E',
    marginBottom: 8,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#E5E7EB',
  },
  footer: {
    alignItems: 'center',
    marginTop: 32,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#2A2A2A',
  },
  version: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  copyright: {
    fontSize: 12,
    color: '#6B7280',
  },
});