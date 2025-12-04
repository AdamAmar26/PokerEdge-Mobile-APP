import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';

interface OpponentSelectorProps {
  opponents: number;
  onOpponentsChange: (count: number) => void;
}

export default function OpponentSelector({ opponents, onOpponentsChange }: OpponentSelectorProps) {
  const decreaseOpponents = () => {
    if (opponents > 0) {
      onOpponentsChange(opponents - 1);
    }
  };

  const increaseOpponents = () => {
    if (opponents < 7) {
      onOpponentsChange(opponents + 1);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Number of Opponents</Text>
      <View style={styles.selector}>
        <TouchableOpacity
          style={[styles.button, opponents === 0 && styles.buttonDisabled]}
          onPress={decreaseOpponents}
          disabled={opponents === 0}
        >
          <Minus size={20} color={opponents === 0 ? '#6B7280' : '#FFFFFF'} />
        </TouchableOpacity>
        
        <View style={styles.countContainer}>
          <Text style={styles.count}>{opponents}</Text>
        </View>
        
        <TouchableOpacity
          style={[styles.button, opponents === 7 && styles.buttonDisabled]}
          onPress={increaseOpponents}
          disabled={opponents === 7}
        >
          <Plus size={20} color={opponents === 7 ? '#6B7280' : '#FFFFFF'} />
        </TouchableOpacity>
      </View>
      <Text style={styles.subtitle}>
        {opponents === 0 ? 'Baseline probabilities' : `Against ${opponents} ${opponents === 1 ? 'opponent' : 'opponents'}`}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  button: {
    width: 44,
    height: 44,
    backgroundColor: '#22C55E',
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#374151',
  },
  countContainer: {
    minWidth: 60,
    alignItems: 'center',
  },
  count: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: 8,
  },
});