import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/types/poker';
import { runMonteCarloSimulation } from '@/utils/pokerEngine';

interface ResultsDisplayProps {
  holeCards: Card[];
  communityCards: Card[];
  opponents: number;
  showCards?: boolean;
}

export default function ResultsDisplay({ holeCards, communityCards, opponents, showCards = true }: ResultsDisplayProps) {
  if (!showCards) {
    return (
      <View style={styles.container}>
        <View style={styles.hiddenState}>
          <Text style={styles.hiddenIcon}>🔒</Text>
          <Text style={styles.hiddenText}>Cards Hidden</Text>
          <Text style={styles.hiddenSubtext}>Show cards to see probabilities</Text>
        </View>
      </View>
    );
  }

  // Run Monte Carlo simulation
  const simulationResult = runMonteCarloSimulation(holeCards, communityCards, opponents, 10000);
  
  const probabilities = {
    win: Math.round(simulationResult.winProbability * 100),
    tie: Math.round(simulationResult.tieProbability * 100),
    lose: Math.round(simulationResult.loseProbability * 100),
  };

  const getHandStrength = () => {
    if (probabilities.win >= 70) return { text: 'Very Strong', color: '#22C55E' };
    if (probabilities.win >= 50) return { text: 'Strong', color: '#EAB308' };
    if (probabilities.win >= 30) return { text: 'Moderate', color: '#F97316' };
    return { text: 'Weak', color: '#DC2626' };
  };

  const handStrength = getHandStrength();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Win Probability</Text>
      
      <View style={styles.mainResult}>
        <Text style={styles.percentage}>{probabilities.win}%</Text>
        <Text style={[styles.strength, { color: handStrength.color }]}>
          {handStrength.text}
        </Text>
      </View>

      <View style={styles.breakdown}>
        <View style={styles.breakdownItem}>
          <View style={[styles.indicator, { backgroundColor: '#22C55E' }]} />
          <Text style={styles.breakdownLabel}>Win</Text>
          <Text style={styles.breakdownValue}>{probabilities.win}%</Text>
        </View>
        
        <View style={styles.breakdownItem}>
          <View style={[styles.indicator, { backgroundColor: '#EAB308' }]} />
          <Text style={styles.breakdownLabel}>Tie</Text>
          <Text style={styles.breakdownValue}>{probabilities.tie}%</Text>
        </View>
        
        <View style={styles.breakdownItem}>
          <View style={[styles.indicator, { backgroundColor: '#DC2626' }]} />
          <Text style={styles.breakdownLabel}>Lose</Text>
          <Text style={styles.breakdownValue}>{probabilities.lose}%</Text>
        </View>
      </View>

      <View style={styles.progressBar}>
        <View 
          style={[
            styles.progressSegment, 
            { 
              backgroundColor: '#22C55E',
              flex: probabilities.win 
            }
          ]} 
        />
        <View 
          style={[
            styles.progressSegment, 
            { 
              backgroundColor: '#EAB308',
              flex: probabilities.tie 
            }
          ]} 
        />
        <View 
          style={[
            styles.progressSegment, 
            { 
              backgroundColor: '#DC2626',
              flex: probabilities.lose 
            }
          ]} 
        />
      </View>

      <View style={styles.simulationInfo}>
        <Text style={styles.simulationText}>
          Monte Carlo Simulation: {simulationResult.iterations.toLocaleString()} iterations
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(31, 41, 55, 0.9)',
    borderRadius: 12,
    padding: 16,
    marginTop: 8,
    maxWidth: 300,
    width: '100%',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  mainResult: {
    alignItems: 'center',
    marginBottom: 16,
  },
  percentage: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  strength: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 4,
  },
  breakdown: {
    marginBottom: 12,
  },
  breakdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  indicator: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  breakdownLabel: {
    flex: 1,
    fontSize: 12,
    color: '#E5E7EB',
  },
  breakdownValue: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  progressBar: {
    flexDirection: 'row',
    height: 6,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressSegment: {
    height: '100%',
  },
  simulationInfo: {
    alignItems: 'center',
  },
  simulationText: {
    fontSize: 10,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  hiddenState: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  hiddenIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  hiddenText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  hiddenSubtext: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});