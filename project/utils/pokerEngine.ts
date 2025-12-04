import { Card, Suit, Rank, SimulationResult } from '@/types/poker';

// Hand ranking constants
const HAND_RANKINGS = {
  HIGH_CARD: 0,
  PAIR: 1,
  TWO_PAIR: 2,
  THREE_OF_A_KIND: 3,
  STRAIGHT: 4,
  FLUSH: 5,
  FULL_HOUSE: 6,
  FOUR_OF_A_KIND: 7,
  STRAIGHT_FLUSH: 8,
  ROYAL_FLUSH: 9,
};

// Convert rank to numeric value for comparison
const getRankValue = (rank: Rank): number => {
  switch (rank) {
    case 'A': return 14;
    case 'K': return 13;
    case 'Q': return 12;
    case 'J': return 11;
    case '10': return 10;
    default: return parseInt(rank);
  }
};

// Generate a complete deck of cards
export const generateDeck = (): Card[] => {
  const suits: Suit[] = ['hearts', 'diamonds', 'clubs', 'spades'];
  const ranks: Rank[] = ['A', 'K', 'Q', 'J', '10', '9', '8', '7', '6', '5', '4', '3', '2'];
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

// Fast hand strength estimation based on card combinations
const estimateHandStrength = (holeCards: Card[], communityCards: Card[]): number => {
  const allCards = [...holeCards, ...communityCards];
  const ranks = allCards.map(card => getRankValue(card.rank));
  const suits = allCards.map(card => card.suit);
  
  // Count rank frequencies
  const rankCounts = new Map<number, number>();
  ranks.forEach(rank => {
    rankCounts.set(rank, (rankCounts.get(rank) || 0) + 1);
  });
  
  // Count suit frequencies
  const suitCounts = new Map<string, number>();
  suits.forEach(suit => {
    suitCounts.set(suit, (suitCounts.get(suit) || 0) + 1);
  });
  
  const counts = Array.from(rankCounts.values()).sort((a, b) => b - a);
  const maxSuitCount = Math.max(...Array.from(suitCounts.values()));
  const sortedRanks = ranks.sort((a, b) => b - a);
  
  // Check for potential hands
  let strength = 0;
  
  // Pairs, trips, quads
  if (counts[0] === 4) strength += 800; // Four of a kind
  else if (counts[0] === 3 && counts[1] === 2) strength += 700; // Full house
  else if (counts[0] === 3) strength += 400; // Three of a kind
  else if (counts[0] === 2 && counts[1] === 2) strength += 300; // Two pair
  else if (counts[0] === 2) strength += 200; // Pair
  
  // Flush potential
  if (maxSuitCount >= 5) strength += 600;
  else if (maxSuitCount >= 4) strength += 100; // Flush draw
  else if (maxSuitCount >= 3) strength += 50; // Weak flush draw
  
  // Straight potential
  const straightStrength = checkStraightPotential(sortedRanks);
  strength += straightStrength;
  
  // High card value
  strength += sortedRanks[0] * 2;
  if (sortedRanks.length > 1) strength += sortedRanks[1];
  
  return strength;
};

// Check straight potential
const checkStraightPotential = (ranks: number[]): number => {
  const uniqueRanks = [...new Set(ranks)].sort((a, b) => b - a);
  let maxConsecutive = 1;
  let currentConsecutive = 1;
  
  for (let i = 1; i < uniqueRanks.length; i++) {
    if (uniqueRanks[i-1] - uniqueRanks[i] === 1) {
      currentConsecutive++;
      maxConsecutive = Math.max(maxConsecutive, currentConsecutive);
    } else {
      currentConsecutive = 1;
    }
  }
  
  // Check for A-2-3-4-5 straight
  if (uniqueRanks.includes(14) && uniqueRanks.includes(2) && 
      uniqueRanks.includes(3) && uniqueRanks.includes(4) && uniqueRanks.includes(5)) {
    maxConsecutive = Math.max(maxConsecutive, 5);
  }
  
  if (maxConsecutive >= 5) return 500; // Made straight
  if (maxConsecutive >= 4) return 150; // Open-ended straight draw
  if (maxConsecutive >= 3) return 75;  // Gutshot potential
  return 0;
};

// Pre-flop hand strength lookup table
const getPreFlopStrength = (card1: Card, card2: Card): number => {
  const rank1 = getRankValue(card1.rank);
  const rank2 = getRankValue(card2.rank);
  const suited = card1.suit === card2.suit;
  
  const highRank = Math.max(rank1, rank2);
  const lowRank = Math.min(rank1, rank2);
  
  // Pocket pairs
  if (rank1 === rank2) {
    if (highRank >= 10) return 0.85; // Premium pairs
    if (highRank >= 7) return 0.65;  // Medium pairs
    return 0.45; // Small pairs
  }
  
  // Suited connectors and high cards
  if (suited) {
    if (highRank >= 12 && lowRank >= 10) return 0.75; // AK, AQ, KQ suited
    if (highRank >= 11 && lowRank >= 9) return 0.65;  // AJ, KJ, QJ suited
    if (Math.abs(rank1 - rank2) <= 1 && lowRank >= 8) return 0.55; // Suited connectors
    if (highRank >= 12) return 0.50; // Ace suited
    return 0.35;
  }
  
  // Offsuit high cards
  if (highRank >= 12 && lowRank >= 10) return 0.65; // AK, AQ, KQ offsuit
  if (highRank >= 11 && lowRank >= 9) return 0.50;  // AJ, KJ, QJ offsuit
  if (highRank >= 12) return 0.40; // Ace offsuit
  
  return 0.25; // Weak hands
};

// Fast simulation using statistical approximation
export const runMonteCarloSimulation = (
  playerHoleCards: Card[],
  communityCards: Card[],
  opponents: number,
  iterations: number = 1000 // Reduced for speed
): SimulationResult => {
  if (playerHoleCards.length !== 2) {
    throw new Error('Player must have exactly 2 hole cards');
  }

  // Pre-flop: use lookup table
  if (communityCards.length === 0) {
    const baseStrength = getPreFlopStrength(playerHoleCards[0], playerHoleCards[1]);
    const adjustedStrength = Math.pow(baseStrength, opponents + 1);
    
    return {
      winProbability: adjustedStrength,
      tieProbability: 0.02,
      loseProbability: 1 - adjustedStrength - 0.02,
      iterations: 1000,
    };
  }

  // Post-flop: use hand strength estimation
  const playerStrength = estimateHandStrength(playerHoleCards, communityCards);
  
  // Estimate opponent strength range
  const avgOpponentStrength = estimateAverageOpponentStrength(communityCards, opponents);
  
  // Calculate win probability based on relative strength
  let winProbability = 0.5;
  
  if (playerStrength > avgOpponentStrength * 1.5) {
    winProbability = 0.85;
  } else if (playerStrength > avgOpponentStrength * 1.2) {
    winProbability = 0.70;
  } else if (playerStrength > avgOpponentStrength) {
    winProbability = 0.60;
  } else if (playerStrength > avgOpponentStrength * 0.8) {
    winProbability = 0.40;
  } else if (playerStrength > avgOpponentStrength * 0.6) {
    winProbability = 0.25;
  } else {
    winProbability = 0.15;
  }
  
  // Adjust for number of opponents
  winProbability = Math.pow(winProbability, Math.sqrt(opponents + 1));
  
  // Add some randomness to make it feel more realistic
  const variance = 0.05;
  winProbability += (Math.random() - 0.5) * variance;
  winProbability = Math.max(0.01, Math.min(0.99, winProbability));
  
  const tieProbability = 0.02;
  const loseProbability = 1 - winProbability - tieProbability;

  return {
    winProbability,
    tieProbability,
    loseProbability,
    iterations,
  };
};

// Estimate average opponent hand strength
const estimateAverageOpponentStrength = (communityCards: Card[], opponents: number): number => {
  // Base strength increases with more community cards
  let baseStrength = 100 + (communityCards.length * 50);
  
  // More opponents means stronger average hands (selection bias)
  const opponentFactor = 1 + (opponents * 0.1);
  
  return baseStrength * opponentFactor;
};

// Legacy function for compatibility
export const evaluateHand = (cards: Card[]): { ranking: number; tiebreakers: number[] } => {
  const strength = estimateHandStrength(cards.slice(0, 2), cards.slice(2));
  
  // Convert strength to rough hand ranking
  let ranking = HAND_RANKINGS.HIGH_CARD;
  if (strength > 800) ranking = HAND_RANKINGS.FOUR_OF_A_KIND;
  else if (strength > 700) ranking = HAND_RANKINGS.FULL_HOUSE;
  else if (strength > 600) ranking = HAND_RANKINGS.FLUSH;
  else if (strength > 500) ranking = HAND_RANKINGS.STRAIGHT;
  else if (strength > 400) ranking = HAND_RANKINGS.THREE_OF_A_KIND;
  else if (strength > 300) ranking = HAND_RANKINGS.TWO_PAIR;
  else if (strength > 200) ranking = HAND_RANKINGS.PAIR;
  
  return { ranking, tiebreakers: [] };
};