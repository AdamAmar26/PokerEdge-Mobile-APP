import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Card } from '@/types/poker';
import { Eye, EyeOff } from 'lucide-react-native';

interface CardDisplayProps {
  cards: Card[];
  maxCards: number;
  onPress: () => void;
  placeholder: string;
  showCards?: boolean;
  onToggleVisibility?: () => void;
  canToggleVisibility?: boolean;
}

export default function CardDisplay({ 
  cards, 
  maxCards, 
  onPress, 
  placeholder, 
  showCards = true,
  onToggleVisibility,
  canToggleVisibility = false 
}: CardDisplayProps) {
  const getSuitSymbol = (suit: string) => {
    switch (suit) {
      case 'hearts': return '♥';
      case 'diamonds': return '♦';
      case 'clubs': return '♣';
      case 'spades': return '♠';
      default: return '';
    }
  };

  const getSuitColor = (suit: string) => {
    return suit === 'hearts' || suit === 'diamonds' ? '#DC2626' : '#000000';
  };

  const renderCard = (card: Card, index: number) => {
    if (!showCards) {
      return (
        <View key={card.id} style={[styles.card, styles.hiddenCard]}>
          <Text style={styles.cardBack}>🂠</Text>
        </View>
      );
    }

    return (
      <View key={card.id} style={styles.card}>
        <Text style={[styles.cardRank, { color: getSuitColor(card.suit) }]}>
          {card.rank}
        </Text>
        <Text style={[styles.cardSuit, { color: getSuitColor(card.suit) }]}>
          {getSuitSymbol(card.suit)}
        </Text>
      </View>
    );
  };

  const renderEmptySlot = (index: number) => (
    <TouchableOpacity
      key={index}
      style={styles.emptyCard}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.emptyCardText}>+</Text>
    </TouchableOpacity>
  );

  return (
    <View>
      {canToggleVisibility && cards.length > 0 && onToggleVisibility && (
        <TouchableOpacity 
          style={styles.toggleButton} 
          onPress={onToggleVisibility}
          activeOpacity={0.7}
        >
          {showCards ? (
            <EyeOff size={16} color="#FFFFFF" />
          ) : (
            <Eye size={16} color="#FFFFFF" />
          )}
          <Text style={styles.toggleButtonText}>
            {showCards ? 'Hide Cards' : 'Show Cards'}
          </Text>
        </TouchableOpacity>
      )}
      <View style={styles.container}>
        {cards.map(renderCard)}
        {Array.from({ length: maxCards - cards.length }, (_, i) => 
          renderEmptySlot(cards.length + i)
        )}
      </View>
      {cards.length === 0 && (
        <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
          <Text style={styles.placeholder}>{placeholder}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    justifyContent: 'center',
  },
  card: {
    width: 50,
    height: 70,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  hiddenCard: {
    backgroundColor: '#1E40AF',
    borderColor: '#3B82F6',
    justifyContent: 'center',
  },
  cardBack: {
    fontSize: 24,
    color: '#FFFFFF',
  },
  cardRank: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  cardSuit: {
    fontSize: 20,
  },
  emptyCard: {
    width: 50,
    height: 70,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#4B5563',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyCardText: {
    fontSize: 20,
    color: '#9CA3AF',
    fontWeight: '300',
  },
  placeholder: {
    color: '#9CA3AF',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 6,
    fontStyle: 'italic',
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(34, 197, 94, 0.8)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 8,
    gap: 6,
  },
  toggleButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});