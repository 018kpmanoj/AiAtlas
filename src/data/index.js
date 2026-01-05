// AiAtlas - Feature Data Index
// Combines all feature modules into a single exportable dataset

import { categories, difficultyLevels, tags } from './categories';
import { featuresPart1 } from './features-part1';
import { featuresPart2 } from './features-part2';
import { featuresPart3 } from './features-part3';
import { featuresPart4 } from './features-part4';

// Combine all features
export const allFeatures = [
  ...featuresPart1,
  ...featuresPart2,
  ...featuresPart3,
  ...featuresPart4
];

// Re-export categories and metadata
export { categories, difficultyLevels, tags };

// Helper functions
export const getFeatureById = (id) => allFeatures.find(f => f.id === id);

export const getFeaturesByCategory = (categoryId) => 
  allFeatures.filter(f => f.category === categoryId);

export const getFeaturesByDifficulty = (difficulty) =>
  allFeatures.filter(f => f.difficulty === difficulty);

export const getFeaturesByTag = (tagId) =>
  allFeatures.filter(f => f.tags.includes(tagId));

export const searchFeatures = (query) => {
  const lowerQuery = query.toLowerCase();
  return allFeatures.filter(f =>
    f.title.toLowerCase().includes(lowerQuery) ||
    f.shortDescription.toLowerCase().includes(lowerQuery) ||
    f.tags.some(t => t.toLowerCase().includes(lowerQuery))
  );
};

export const getRelatedFeatures = (featureId, limit = 5) => {
  const feature = getFeatureById(featureId);
  if (!feature) return [];
  
  // Find features with overlapping tags or same category
  return allFeatures
    .filter(f => f.id !== featureId)
    .map(f => ({
      ...f,
      relevance: 
        (f.category === feature.category ? 2 : 0) +
        f.tags.filter(t => feature.tags.includes(t)).length
    }))
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, limit);
};

// Statistics
export const getStats = () => ({
  totalFeatures: allFeatures.length,
  byCategory: categories.map(c => ({
    ...c,
    count: allFeatures.filter(f => f.category === c.id).length
  })),
  byDifficulty: difficultyLevels.map(d => ({
    ...d,
    count: allFeatures.filter(f => f.difficulty === d.id).length
  })),
  byTag: tags.map(t => ({
    ...t,
    count: allFeatures.filter(f => f.tags.includes(t.id)).length
  }))
});

