import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

interface PokerTableProps {
  children: React.ReactNode;
}

export default function PokerTable({ children }: PokerTableProps) {
  return (
    <View style={styles.container}>
      <View style={styles.tableOuter}>
        <View style={styles.tableInner}>
          <View style={styles.felt}>
            {children}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  tableOuter: {
    width: Math.min(width - 40, 400),
    height: Math.min(height * 0.7, 600),
    backgroundColor: '#8B4513',
    borderRadius: 200,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  tableInner: {
    flex: 1,
    backgroundColor: '#654321',
    borderRadius: 188,
    padding: 8,
  },
  felt: {
    flex: 1,
    backgroundColor: '#0F4C3A',
    borderRadius: 180,
    position: 'relative',
    shadowInset: true,
  },
});