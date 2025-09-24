// Step 1: Load DNA Data
export async function loadDnaData() {
  try {
    const response = await fetch('/dna_data.json');
    if (!response.ok) {
      throw new Error('Failed to load DNA data');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error loading DNA data:', error);
    throw error;
  }
}

// Step 2: Preprocess Data
export function preprocessData(dataset) {
  if (!dataset || !dataset.species) {
    throw new Error('Invalid dataset format');
  }

  return dataset.species.map(species => ({
    id: species.id,
    name: species.name,
    scientific_name: species.scientific_name,
    habitat: species.habitat,
    conservation: species.conservation,
    coordinates: species.coordinates,
    region: species.region,
    sequence: species.sample_sequence.toUpperCase()
  }));
}

// Step 3: K-mer Analysis
export function extractKmers(sequence, k = 4) {
  if (!sequence || sequence.length < k) {
    return [];
  }
  
  const kmers = [];
  const cleanSequence = sequence.replace(/[^ATGC]/g, '');
  
  for (let i = 0; i <= cleanSequence.length - k; i++) {
    kmers.push(cleanSequence.substring(i, i + k));
  }
  
  return kmers;
}

export function calculateKmerFrequency(sequence, k = 4) {
  const kmers = extractKmers(sequence, k);
  const frequency = {};
  
  kmers.forEach(kmer => {
    frequency[kmer] = (frequency[kmer] || 0) + 1;
  });
  
  const total = kmers.length;
  if (total > 0) {
    Object.keys(frequency).forEach(kmer => {
      frequency[kmer] = frequency[kmer] / total;
    });
  }
  
  return frequency;
}

// Step 4: Cosine Similarity Classification
export function cosineSimilarity(freq1, freq2) {
  const allKmers = new Set([...Object.keys(freq1), ...Object.keys(freq2)]);
  
  let dotProduct = 0;
  let norm1 = 0;
  let norm2 = 0;
  
  allKmers.forEach(kmer => {
    const val1 = freq1[kmer] || 0;
    const val2 = freq2[kmer] || 0;
    
    dotProduct += val1 * val2;
    norm1 += val1 * val1;
    norm2 += val2 * val2;
  });
  
  if (norm1 === 0 || norm2 === 0) {
    return 0;
  }
  
  return dotProduct / (Math.sqrt(norm1) * Math.sqrt(norm2));
}

export function classifySequence(inputSequence, trainingData, threshold = 0.7) {
  if (!inputSequence || !trainingData || trainingData.length === 0) {
    return { success: false, error: 'Invalid input' };
  }
  
  const inputFreq = calculateKmerFrequency(inputSequence, 4);
  
  const similarities = trainingData.map(species => {
    const speciesFreq = calculateKmerFrequency(species.sequence, 4);
    const similarity = cosineSimilarity(inputFreq, speciesFreq);
    
    return {
      ...species,
      confidence: isNaN(similarity) ? 0 : Math.round(similarity * 100) / 100
    };
  });
  
  similarities.sort((a, b) => b.confidence - a.confidence);
  const bestMatch = similarities[0];
  
  return {
    success: true,
    species: bestMatch.confidence >= threshold ? bestMatch : null,
    confidence: isNaN(bestMatch.confidence) ? 0 : bestMatch.confidence,
    threshold: threshold
  };
}

// Main function
export async function initializeDnaClassifier() {
  try {
    const rawData = await loadDnaData();
    const trainingData = preprocessData(rawData);
    console.log(`DNA Classifier ready with ${trainingData.length} species`);
    return trainingData;
  } catch (error) {
    console.error('Failed to initialize:', error);
    throw error;
  }
}