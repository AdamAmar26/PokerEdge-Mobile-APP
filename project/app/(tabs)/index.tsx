import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useScreenSecurity } from '@/hooks/useScreenSecurity';
import CardPicker from '@/components/CardPicker';
import CardDisplay from '@/components/CardDisplay';
import ResultsDisplay from '@/components/ResultsDisplay';
import OpponentSelector from '@/components/OpponentSelector';
import PokerTable from '@/components/PokerTable';
import { Card } from '@/types/poker';

export default function GameScreen() {
  useScreenSecurity();
  
  const [holeCards, setHoleCards] = useState<Card[]>([]);
  const [communityCards, setCommunityCards] = useState<Card[]>([]);
  const [opponents, setOpponents] = useState<number>(1);
  const [showCardPicker, setShowCardPicker] = useState<boolean>(false);
  const [pickingFor, setPickingFor] = useState<'hole' | 'community'>('hole');
  const [showHoleCards, setShowHoleCards] = useState<boolean>(false);
  const [showCommunityCards, setShowCommunityCards] = useState<boolean>(true);

  const getAllSelectedCards = (): Card[] => {
    return [...holeCards, ...communityCards];
  };

  const handleCardSelect = (card: Card) => {
    if (pickingFor === 'hole' && holeCards.length < 2) {
      setHoleCards([...holeCards, card]);
      if (holeCards.length === 1) {
        setShowCardPicker(false);
      }
    } else if (pickingFor === 'community' && communityCards.length < 5) {
      setCommunityCards([...communityCards, card]);
      if (communityCards.length === 4) {
        setShowCardPicker(false);
      }
    }
  };

  const clearCards = () => {
    setHoleCards([]);
    setCommunityCards([]);
    setShowHoleCards(false);
  };

  const openCardPicker = (type: 'hole' | 'community') => {
    setPickingFor(type);
    setShowCardPicker(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.title}>PokerEdge</Text>
        <Text style={styles.subtitle}>Texas Hold'em Calculator</Text>
      </View>
      
      <PokerTable>
        <ScrollView 
          style={styles.scrollView} 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.gameArea}>
            {/* Community Cards Section - Center of table */}
            <View style={styles.communitySection}>
              <Text style={styles.sectionTitle}>Community Cards</Text>
              <CardDisplay
                cards={communityCards}
                maxCards={5}
                onPress={() => openCardPicker('community')}
                placeholder="Board cards"
                showCards={showCommunityCards}
                onToggleVisibility={() => setShowCommunityCards(!showCommunityCards)}
                canToggleVisibility={true}
              />
            </View>

            {/* Hole Cards Section - Bottom of table */}
            <View style={styles.holeCardsSection}>
              <Text style={styles.sectionTitle}>Your Hole Cards</Text>
              <CardDisplay
                cards={holeCards}
                maxCards={2}
                onPress={() => openCardPicker('hole')}
                placeholder="Your cards"
                showCards={showHoleCards}
                onToggleVisibility={() => setShowHoleCards(!showHoleCards)}
                canToggleVisibility={true}
              />
            </View>

            {/* Opponents Selector */}
            <OpponentSelector
              opponents={opponents}
              onOpponentsChange={setOpponents}
            />

            {/* Action Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity style={styles.clearButton} onPress={clearCards}>
                <Text style={styles.clearButtonText}>Clear All</Text>
              </TouchableOpacity>
            </View>

            {/* Results Display */}
            {holeCards.length === 2 && showHoleCards && (
              <ResultsDisplay
                holeCards={holeCards}
                communityCards={communityCards}
                opponents={opponents}
                showCards={showHoleCards && showCommunityCards}
              />
            )}
          </View>
        </ScrollView>
      </PokerTable>

      {showCardPicker && (
        <CardPicker
          onSelectCard={handleCardSelect}
          onClose={() => setShowCardPicker(false)}
          selectedCards={getAllSelectedCards()}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#1A1A1A',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  gameArea: {
    alignItems: 'center',
    justifyContent: 'space-around',
    minHeight: 400,
  },
  communitySection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  holeCardsSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  clearButton: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  clearButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});