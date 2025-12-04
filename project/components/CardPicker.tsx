import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Modal 
} from 'react-native';
import { Card, Suit, Rank } from '@/types/poker';
import { X } from 'lucide-react-native';

interface CardPickerProps {
  onSelectCard: (card: Card) => void;
  onClose: () => void;
  selectedCards: Card[];
}

export default function CardPicker({ onSelectCard, onClose, selectedCards }: CardPickerProps) {
  const suits: Suit[] = ['spades', 'hearts', 'diamonds', 'clubs'];
  const ranks: Rank[] = ['A', 'K', 'Q', 'J', '10', '9', '8', '7', '6', '5', '4', '3', '2'];

  const generateDeck = (): Card[] => {
    const deck: Card[] = [];
    suits.forEach(suit => {
      ranks.forEach(rank => {
        deck.push({
          suit,
          rank,
          id: `${rank}-${suit}`,
        });
      });
    });
    return deck;
  };

  const deck = generateDeck();
  
  const isCardSelected = (card: Card) => {
    return selectedCards.some(selected => selected.id === card.id);
  };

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

  const handleCardPress = (card: Card) => {
    if (!isCardSelected(card)) {
      onSelectCard(card);
    }
  };

  return (
    <Modal
      visible={true}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Select Card</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <X size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.deckContainer}>
          <View style={styles.deck}>
            {deck.map(card => {
              const selected = isCardSelected(card);
              return (
                <TouchableOpacity
                  key={card.id}
                  style={[
                    styles.card,
                    selected && styles.cardSelected,
                  ]}
                  onPress={() => handleCardPress(card)}
                  disabled={selected}
                  activeOpacity={selected ? 1 : 0.7}
                >
                  <Text style={[
                    styles.cardRank,
                    { color: selected ? '#9CA3AF' : getSuitColor(card.suit) }
                  ]}>
                    {card.rank}
                  </Text>
                  <Text style={[
                    styles.cardSuit,
                    { color: selected ? '#9CA3AF' : getSuitColor(card.suit) }
                  ]}>
                    {getSuitSymbol(card.suit)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F4C3A',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A2A',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  closeButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  deckContainer: {
    padding: 20,
  },
  deck: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  card: {
    width: 70,
    height: 98,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 12,
  },
  cardSelected: {
    backgroundColor: '#F3F4F6',
    borderColor: '#9CA3AF',
    opacity: 0.5,
  },
  cardRank: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardSuit: {
    fontSize: 28,
  },
});