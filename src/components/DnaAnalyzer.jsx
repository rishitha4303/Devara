import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { initializeDnaClassifier, classifySequence } from '../utils/dnaML.js';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const DnaAnalyzer = () => {
  const [sequence, setSequence] = useState('');
  const [trainingData, setTrainingData] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState('form'); // 'form', 'table', 'cards', 'map'

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await initializeDnaClassifier();
        setTrainingData(data);
      } catch (error) {
        console.error('Failed to load data:', error);
      }
    };
    loadData();
  }, []);

  const handleAnalyze = async () => {
    if (!sequence.trim()) return;
    
    setLoading(true);
    try {
      // Split sequences by line breaks for batch processing
      const sequences = sequence.split('\n')
        .map(seq => seq.trim())
        .filter(seq => seq.length > 0);
      
      const batchResults = [];
      
      for (let i = 0; i < sequences.length; i++) {
        const cleanSequence = sequences[i].toUpperCase().replace(/[^ATGC]/g, '');
        if (cleanSequence.length > 0) {
          const classificationResult = classifySequence(cleanSequence, trainingData, 0.3);
          batchResults.push({
            id: i + 1,
            inputSequence: sequences[i],
            cleanSequence: cleanSequence,
            result: classificationResult
          });
        }
      }
      
      setResults(batchResults);
      setViewMode('table'); // Switch to table view after analysis
    } catch (error) {
      console.error('Analysis failed:', error);
    }
    setLoading(false);
  };

  const loadSample = () => {
    setSequence('ATGCCGTACGAATTCGCTAGCGGATCCAAGCTTATCGATACCGTCGACCTCGAGGGCCCAGATCTGGATCCGCTAGCGAATTCGTACGGCCATGGAAGCTTGCATGCCTGCAGGTCGACTCTAGAGGATCCCGGGTTTTCCCAGTCACGACGTTGTAAAACGAC');
  };

  const loadBatchSample = () => {
    const batchSequences = [
      'ATGCCGTACGAATTCGCTAGCGGATCCAAGCTTATCGATACCGTCGACCTCGAGGGCCCAGATCTGGATCCGCTAGCGAATTCGTACGGCCATGGAAGCTTGCATGCCTGCAGGTCGACTCTAGAGGATCCCGGGTTTTCCCAGTCACGACGTTGTAAAACGAC',
      'GCATGCCTGCAGGTCGACTCTAGAGGATCCCGGGTTTTCCCAGTCACGACGTTGTAAAACGACGGCCAGTGAATTGTAATACGACTCACTATAGGGCGAATTGGGATCCAAAGCATGCCGTACGAATTCGCTAGCGGATCCAAGCTTATCGATACCGTCGACCTC',
      'CGACTACGGCATGCGACTACGGCATGCGACTACGGCATGCGACTACGGCATGCGACTACGGCATGCGACTACGGCATGCGACTACGGCATGCGACTACGGCATGCGACTACGGCATGCGACTACGGCATGCGACTACGGCATGCGACTACGGCATGCGAC'
    ];
    setSequence(batchSequences.join('\n'));
  };

  const loadRealisticSample = () => {
    const realisticSamples = [
      'ATGCCGTACGAATTCGCTAGCGGATCCAAGCTTATCGATACCGTCGACCTCGAGGGCCCAGATCTGGATCCGCTAGCGAATTCGTACGGCCATGGAAGCTTGCATGCCTGCAGGTCGACTCTAGAGGATCCCGGGTTTTCCCAGTCACGACGTTGTAAAACGAG',
      'GCATGCCTGCAGGTCGACTCTAGAGGATCCCGGGTTTTCCCAGTCACGACGTTGTAAAACGACGGCCAGTGAATTGTAATACGACTCACTATAGGGCGAAT',
      'CGACTACGGCATGCGACTACGGCATGCGACTACGGCATGCGAGTACGGCATGCGACTACGGCATGCGACTACGGCATGCGACTACGGCATGCGACTACGGCA',
      'TTTTAAAACCCGGGATTTAAAACCCGGGATTTAAAACCCGGGATTTAAAACCCGGGATTTAAAACCCGGGATTTAAAACCCGGGATT'
    ];
    setSequence(realisticSamples.join('\n'));
  };

  const clearResults = () => {
    setResults([]);
    setSequence('');
    setViewMode('form');
  };

  return (
    <div style={{ 
      position: 'relative',
      minHeight: '100vh'
    }}>
      {/* Underwater Wave Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: -1
        }}
      >
        <source src="/Wave of underwater for website background video - crackcodex.publer.com.mp4" type="video/mp4" />
      </video>

      {/* Main Content */}
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '15px 25px',
        position: 'relative',
        zIndex: 1
      }}>
        
        {/* Enhanced Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '25px',
          padding: '25px',
          background: 'rgba(0, 40, 80, 0.85)',
          borderRadius: '25px',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2), 0 0 30px rgba(0, 150, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(45deg, rgba(0, 150, 255, 0.05), rgba(0, 200, 255, 0.05))',
            borderRadius: '25px'
          }}></div>
          <h1 style={{ 
            margin: '0',
            fontSize: '3.2rem',
            color: 'white',
            fontWeight: '900',
            textShadow: '0 0 30px rgba(100, 200, 255, 0.8), 0 2px 4px rgba(0, 0, 0, 0.5)',
            letterSpacing: '-0.5px',
            position: 'relative',
            zIndex: 1
          }}>
            🌊 Marine DNA Species Classifier
          </h1>
          <p style={{ 
            margin: '20px 0 0 0',
            fontSize: '1.3rem',
            color: 'rgba(255, 255, 255, 0.95)',
            textShadow: '1px 1px 3px rgba(0, 0, 0, 0.8)',
            fontWeight: '500',
            position: 'relative',
            zIndex: 1
          }}>
            🧬 AI-Powered Ocean Biodiversity Analysis | {trainingData.length} species | {results.length} analyzed
          </p>
        </div>

        {/* Enhanced Navigation Tabs */}
        <div style={{ 
          marginBottom: '20px',
          display: 'flex',
          gap: '12px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          padding: '0 10px'
        }}>
          {[
            { key: 'form', icon: '🧪', label: 'Input Form', colors: ['#006994', '#0288d1'], hover: ['#005577', '#0277bd'] },
            { key: 'table', icon: '📊', label: `Table (${results.length})`, colors: ['#00acc1', '#26c6da'], hover: ['#00838f', '#00b8d4'] },
            { key: 'cards', icon: '🃏', label: 'Cards', colors: ['#26a69a', '#4db6ac'], hover: ['#00695c', '#26a69a'] },
            { key: 'map', icon: '🗺️', label: 'Map', colors: ['#42a5f5', '#2196f3'], hover: ['#1e88e5', '#1976d2'] },
          ].map(({ key, icon, label, colors, hover }) => (
            <button 
              key={key}
              onClick={() => setViewMode(key)} 
              disabled={key !== 'form' && results.length === 0}
              style={{ 
                padding: '14px 24px',
                fontSize: '15px',
                fontWeight: '700',
                background: viewMode === key ? 
                  `linear-gradient(135deg, ${colors[0]}, ${colors[1]})` : 
                  'rgba(255, 255, 255, 0.15)',
                color: 'white',
                border: viewMode === key ? 
                  `1px solid ${colors[0]}80` : 
                  '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '25px',
                backdropFilter: 'blur(15px)',
                textShadow: '1px 1px 2px rgba(0, 0, 0, 0.7)',
                cursor: (key !== 'form' && results.length === 0) ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: viewMode === key ? 
                  `0 8px 25px ${colors[0]}40` : 
                  '0 4px 15px rgba(0, 0, 0, 0.2)',
                transform: viewMode === key ? 'translateY(-2px)' : 'translateY(0)',
                opacity: (key !== 'form' && results.length === 0) ? 0.4 : 1
              }}
              onMouseEnter={(e) => {
                if (key === 'form' || results.length > 0) {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.background = `linear-gradient(135deg, ${hover[0]}, ${hover[1]})`;
                  e.target.style.boxShadow = `0 12px 30px ${colors[0]}60`;
                }
              }}
              onMouseLeave={(e) => {
                if (viewMode === key) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.background = `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`;
                  e.target.style.boxShadow = `0 8px 25px ${colors[0]}40`;
                } else {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.background = 'rgba(255, 255, 255, 0.15)';
                  e.target.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
                }
              }}
            >
              {icon} {label}
            </button>
          ))}
          <button 
            onClick={clearResults} 
            disabled={results.length === 0}
            style={{ 
              padding: '14px 24px',
              fontSize: '15px',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #00695c, #00897b)',
              color: 'white',
              border: '1px solid rgba(0, 105, 92, 0.5)',
              borderRadius: '25px',
              backdropFilter: 'blur(15px)',
              textShadow: '1px 1px 2px rgba(0, 0, 0, 0.7)',
              opacity: results.length === 0 ? 0.4 : 1,
              cursor: results.length === 0 ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: results.length === 0 ? 
                '0 4px 15px rgba(0, 0, 0, 0.2)' : 
                '0 8px 25px rgba(0, 105, 92, 0.4)'
            }}
            onMouseEnter={(e) => {
              if (results.length > 0) {
                e.target.style.transform = 'translateY(-3px)';
                e.target.style.background = 'linear-gradient(135deg, #004d40, #00695c)';
                e.target.style.boxShadow = '0 12px 30px rgba(0, 105, 92, 0.6)';
              }
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.background = 'linear-gradient(135deg, #00695c, #00897b)';
              e.target.style.boxShadow = results.length === 0 ? 
                '0 4px 15px rgba(0, 0, 0, 0.2)' : 
                '0 8px 25px rgba(0, 105, 92, 0.4)';
            }}
          >
            🗑️ Clear
          </button>
        </div>

        {/* Enhanced Input Form */}
        {viewMode === 'form' && (
          <div style={{ 
            marginBottom: '25px',
            padding: '25px',
            background: 'rgba(255, 255, 255, 0.15)',
            borderRadius: '25px',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15), 0 0 20px rgba(0, 150, 255, 0.1)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'radial-gradient(circle at center, rgba(0, 150, 255, 0.03), transparent)',
              borderRadius: '25px'
            }}></div>
            
            <h3 style={{ 
              color: 'white',
              fontSize: '1.8rem',
              textAlign: 'center',
              marginBottom: '8px',
              fontWeight: '700',
              textShadow: '0 0 15px rgba(100, 200, 255, 0.6)',
              position: 'relative',
              zIndex: 1
            }}>🧬 DNA Sequence Input</h3>
            <p style={{ 
              color: 'rgba(255, 255, 255, 0.9)',
              textAlign: 'center',
              marginBottom: '20px',
              textShadow: '1px 1px 2px rgba(0, 0, 0, 0.7)',
              fontSize: '1rem',
              fontWeight: '500',
              position: 'relative',
              zIndex: 1
            }}>Enter marine DNA sequences for AI-powered species classification</p>

            <textarea
              value={sequence}
              onChange={(e) => setSequence(e.target.value)}
              placeholder="Enter DNA sequence(s) here...&#10;For batch processing, put one sequence per line:&#10;ATGCCGTACGAATTCGCTAGC...&#10;GCATGCCTGCAGGTCGACT...&#10;CGACTACGGCATGCGACT..."
              rows={6}
              style={{ 
                width: '100%', 
                padding: '20px',
                fontFamily: 'Consolas, Monaco, "Courier New", monospace',
                fontSize: '15px',
                resize: 'vertical',
                minHeight: '140px',
                background: 'rgba(0, 0, 0, 0.3)',
                color: 'white',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '15px',
                backdropFilter: 'blur(10px)',
                outline: 'none',
                transition: 'all 0.3s ease',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.2)',
                position: 'relative',
                zIndex: 1
              }}
            />
            
            {/* Action Buttons */}
            <div style={{ 
              margin: '20px 0',
              display: 'flex',
              gap: '15px',
              flexWrap: 'wrap',
              justifyContent: 'center',
              position: 'relative',
              zIndex: 1
            }}>
              {[
                { onClick: loadSample, colors: ['#00838f', '#00acc1'], label: '📝 Load Single Sample' },
                { onClick: loadBatchSample, colors: ['#00695c', '#00897b'], label: '📊 Load Batch Sample' },
                { onClick: loadRealisticSample, colors: ['#0288d1', '#42a5f5'], label: '🔬 Load Realistic Sample' }
              ].map(({ onClick, colors, label }, index) => (
                <button 
                  key={index}
                  onClick={onClick} 
                  style={{ 
                    padding: '12px 20px',
                    background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
                    color: 'white',
                    border: `1px solid ${colors[0]}40`,
                    borderRadius: '25px',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: `0 6px 20px ${colors[0]}40`,
                    textShadow: '1px 1px 2px rgba(0, 0, 0, 0.5)',
                    backdropFilter: 'blur(10px)'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = `0 8px 25px ${colors[0]}60`;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = `0 6px 20px ${colors[0]}40`;
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Enhanced Analyze Button */}
            <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
              <button 
                onClick={handleAnalyze} 
                disabled={loading}
                style={{ 
                  padding: '16px 40px',
                  background: loading ? 
                    'rgba(149, 165, 166, 0.8)' : 
                    'linear-gradient(135deg, #0097a7, #006064)',
                  color: 'white',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '30px',
                  fontSize: '16px',
                  fontWeight: '800',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  boxShadow: loading ? 
                    '0 6px 15px rgba(0, 0, 0, 0.2)' : 
                    '0 8px 25px rgba(0, 151, 167, 0.5), 0 0 15px rgba(0, 188, 212, 0.3)',
                  textShadow: '1px 1px 3px rgba(0, 0, 0, 0.7)',
                  opacity: loading ? 0.6 : 1,
                  transition: 'all 0.4s ease',
                  backdropFilter: 'blur(10px)',
                  position: 'relative',
                  transform: loading ? 'scale(0.98)' : 'scale(1)'
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'scale(1.02) translateY(-2px)';
                    e.target.style.background = 'linear-gradient(135deg, #00838f, #004d40)';
                    e.target.style.boxShadow = '0 10px 30px rgba(0, 151, 167, 0.7), 0 0 20px rgba(0, 188, 212, 0.4)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'scale(1) translateY(0)';
                    e.target.style.background = 'linear-gradient(135deg, #0097a7, #006064)';
                    e.target.style.boxShadow = '0 8px 25px rgba(0, 151, 167, 0.5), 0 0 15px rgba(0, 188, 212, 0.3)';
                  }
                }}
              >
                {loading ? '🌊 Analyzing Marine DNA...' : `🚀 Analyze ${sequence.split('\n').filter(s => s.trim()).length} Sequence(s)`}
              </button>
            </div>
          </div>
        )}

        {/* Enhanced Ocean-Themed Table View */}
        {viewMode === 'table' && results.length > 0 && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.15)',
            borderRadius: '25px',
            padding: '25px',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15), 0 0 20px rgba(0, 150, 255, 0.1)',
            marginBottom: '20px'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '25px' }}>
              <h3 style={{
                color: 'white',
                fontSize: '1.8rem',
                fontWeight: '700',
                textShadow: '0 0 15px rgba(100, 200, 255, 0.6)',
                margin: '0 0 10px 0'
              }}>🧬 DNA Classification Results</h3>
              <p style={{
                color: 'rgba(255, 255, 255, 0.9)',
                fontSize: '1.1rem',
                margin: '0'
              }}>{results.length} sequences analyzed</p>
            </div>
            
            <div style={{
              overflowX: 'auto',
              borderRadius: '15px',
              background: 'rgba(0, 0, 0, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'linear-gradient(135deg, rgba(0, 100, 150, 0.8), rgba(0, 150, 200, 0.8))' }}>
                    {['#', 'DNA Sequence', 'Species', 'Habitat', 'Confidence', 'Status'].map((header) => (
                      <th key={header} style={{ 
                        padding: '15px 12px', 
                        textAlign: 'left',
                        color: 'white',
                        fontWeight: '700',
                        fontSize: '14px',
                        textShadow: '1px 1px 2px rgba(0, 0, 0, 0.7)'
                      }}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {results.map((item, index) => (
                    <tr key={item.id} style={{
                      background: index % 2 === 0 ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 150, 255, 0.08)',
                      borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                    }}>
                      <td style={{ padding: '12px', color: 'white', fontWeight: '600' }}>{item.id}</td>
                      <td style={{ 
                        padding: '12px', 
                        fontFamily: '"Consolas", "Monaco", monospace',
                        fontSize: '13px',
                        color: 'rgba(255, 255, 255, 0.9)',
                        maxWidth: '200px'
                      }}>
                        {item.cleanSequence.substring(0, 40)}...
                      </td>
                      <td style={{ padding: '12px', color: 'white', fontWeight: '600' }}>
                        {item.result.success && item.result.species ? 
                          <span style={{
                            background: 'linear-gradient(135deg, #2ecc71, #27ae60)',
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: '12px'
                          }}>
                            {item.result.species.name}
                          </span> : 
                          <span style={{
                            background: 'rgba(255, 100, 100, 0.8)',
                            padding: '4px 8px',
                            borderRadius: '12px',
                            fontSize: '12px'
                          }}>No match</span>
                        }
                      </td>
                      <td style={{ padding: '12px', color: 'rgba(255, 255, 255, 0.9)' }}>
                        {item.result.success && item.result.species ? item.result.species.habitat : '-'}
                      </td>
                      <td style={{ padding: '12px' }}>
                        <span style={{ 
                          color: item.result.confidence > 0.8 ? '#00897b' : 
                                 item.result.confidence > 0.5 ? '#26c6da' : '#00acc1',
                          fontWeight: '700'
                        }}>
                          {Math.round(item.result.confidence * 100)}%
                        </span>
                      </td>
                      <td style={{ padding: '12px' }}>
                        {item.result.success ? 
                          <span style={{ color: '#00897b', fontWeight: '600' }}>✓ Success</span> : 
                          <span style={{ color: '#00acc1', fontWeight: '600' }}>✗ Failed</span>
                        }
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Enhanced Ocean-Themed Card View */}
        {viewMode === 'cards' && results.length > 0 && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.15)',
            borderRadius: '25px',
            padding: '25px',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15), 0 0 20px rgba(0, 150, 255, 0.1)',
            marginBottom: '20px'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <h3 style={{
                color: 'white',
                fontSize: '1.8rem',
                fontWeight: '700',
                textShadow: '0 0 15px rgba(100, 200, 255, 0.6)',
                margin: '0 0 10px 0'
              }}>🐟 Marine Species Cards</h3>
              <p style={{
                color: 'rgba(255, 255, 255, 0.9)',
                fontSize: '1.1rem',
                margin: '0'
              }}>Detailed classification results</p>
            </div>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
              gap: '25px' 
            }}>
              {results.map((item) => (
                item.result.success && item.result.species && (
                  <div key={item.id} style={{ 
                    background: 'rgba(255, 255, 255, 0.15)',
                    borderRadius: '20px', 
                    padding: '25px',
                    backdropFilter: 'blur(15px)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    boxShadow: '0 15px 30px rgba(0, 0, 0, 0.15)',
                    transition: 'all 0.3s ease',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: 'radial-gradient(circle at top right, rgba(0, 150, 255, 0.05), transparent)',
                      borderRadius: '20px'
                    }}></div>
                    
                    <div style={{ position: 'relative', zIndex: 1 }}>
                      <h4 style={{ 
                        margin: '0 0 8px 0', 
                        color: 'white',
                        fontSize: '1.4rem',
                        fontWeight: '700',
                        textShadow: '0 0 10px rgba(100, 200, 255, 0.5)'
                      }}>
                        🐠 {item.result.species.name}
                      </h4>
                      
                      <p style={{ 
                        fontSize: '14px', 
                        color: 'rgba(255, 255, 255, 0.8)', 
                        fontStyle: 'italic',
                        margin: '0 0 15px 0'
                      }}>
                        {item.result.species.scientific_name}
                      </p>
                      
                      <div style={{ 
                        marginBottom: '15px',
                        color: 'rgba(255, 255, 255, 0.9)'
                      }}>
                        <strong style={{ color: 'white' }}>🏝️ Habitat:</strong> {item.result.species.habitat}
                      </div>
                      
                      <div style={{ 
                        marginBottom: '15px',
                        color: 'rgba(255, 255, 255, 0.9)'
                      }}>
                        <strong style={{ color: 'white' }}>🎯 Confidence:</strong>
                        <span style={{ 
                          marginLeft: '8px',
                          color: item.result.confidence > 0.8 ? '#00897b' : 
                                 item.result.confidence > 0.5 ? '#26c6da' : '#00acc1',
                          fontWeight: '700'
                        }}>
                          {Math.round(item.result.confidence * 100)}%
                        </span>
                      </div>
                      
                      <div style={{
                        background: 'rgba(0, 0, 0, 0.2)',
                        padding: '10px',
                        borderRadius: '10px',
                        border: '1px solid rgba(255, 255, 255, 0.2)'
                      }}>
                        <strong style={{ color: 'white', fontSize: '12px' }}>🧬 DNA Sequence:</strong>
                        <div style={{ 
                          fontFamily: '"Consolas", "Monaco", monospace',
                          fontSize: '11px',
                          color: 'rgba(255, 255, 255, 0.8)',
                          marginTop: '5px',
                          wordBreak: 'break-all'
                        }}>
                          {item.cleanSequence.substring(0, 60)}...
                        </div>
                      </div>
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>
        )}

        {/* Enhanced Ocean-Themed Map View - No Results */}
        {viewMode === 'map' && results.length === 0 && (
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.15)',
            borderRadius: '25px',
            padding: '40px',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15), 0 0 20px rgba(0, 150, 255, 0.1)',
            textAlign: 'center',
            marginBottom: '30px'
          }}>
            <h3 style={{
              color: 'white',
              fontSize: '1.8rem',
              fontWeight: '700',
              textShadow: '0 0 15px rgba(100, 200, 255, 0.6)',
              margin: '0 0 15px 0'
            }}>🗺️ Ocean Map - No Results Yet</h3>
            <p style={{
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: '1.1rem',
              marginBottom: '20px'
            }}>To see marine species markers on the map:</p>
            <ol style={{ 
              textAlign: 'left', 
              display: 'inline-block',
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: '1rem'
            }}>
              <li>Go to "🧪 Input Form" tab</li>
              <li>Click "📊 Load Batch Sample" or enter DNA sequences</li>
              <li>Click "🚀 Analyze" button</li>
              <li>Return to this Map View to see ocean markers</li>
            </ol>
            <button 
              onClick={() => setViewMode('form')}
              style={{ 
                padding: '15px 25px',
                background: 'linear-gradient(135deg, #0096ff, #00b4ff)',
                color: 'white',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '25px',
                fontSize: '15px',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 8px 25px rgba(0, 150, 255, 0.4)',
                textShadow: '1px 1px 2px rgba(0, 0, 0, 0.7)',
                backdropFilter: 'blur(10px)',
                marginTop: '20px'
              }}
            >
              🧪 Go to Input Form
            </button>
          </div>
        )}

        {/* Enhanced Ocean-Themed Map View */}
        {viewMode === 'map' && results.length > 0 && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.15)',
            borderRadius: '25px',
            padding: '25px',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15), 0 0 20px rgba(0, 150, 255, 0.1)',
            marginBottom: '20px'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '25px' }}>
              <h3 style={{
                color: 'white',
                fontSize: '1.8rem',
                fontWeight: '700',
                textShadow: '0 0 15px rgba(100, 200, 255, 0.6)',
                margin: '0 0 10px 0'
              }}>🗺️ Ocean Species Location Map</h3>
              <p style={{
                color: 'rgba(255, 255, 255, 0.9)',
                fontSize: '1.1rem',
                margin: '0'
              }}>Interactive map showing detected marine species at their natural habitat locations</p>
            </div>
            
            <div style={{ 
              marginBottom: '15px', 
              padding: '12px', 
              background: 'rgba(0, 150, 255, 0.15)', 
              borderRadius: '12px', 
              fontSize: '14px',
              border: '1px solid rgba(0, 150, 255, 0.3)'
            }}>
              <strong style={{ color: 'white' }}>🔍 Analysis Summary:</strong> 
              <span style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                Found {results.length} DNA sequences. {results.filter(r => r.result.success).length} successful classifications ready for mapping.
              </span>
            </div>

            <div style={{ 
              height: '500px', 
              width: '100%', 
              border: '1px solid rgba(255, 255, 255, 0.3)', 
              borderRadius: '15px', 
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
            }}>
              <MapContainer 
                center={[20, 0]} 
                zoom={2} 
                style={{ height: '100%', width: '100%' }}
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                {results.map((item) => 
                  item.result.success && item.result.species && item.result.species.coordinates && (
                    <Marker 
                      key={item.id} 
                      position={[item.result.species.coordinates.lat, item.result.species.coordinates.lng]}
                    >
                      <Popup>
                        <div style={{ textAlign: 'center', minWidth: '200px' }}>
                          <h4 style={{ margin: '0 0 8px 0', color: '#006994', fontSize: '16px' }}>
                            {item.result.species.name}
                          </h4>
                          <p style={{ fontSize: '12px', fontStyle: 'italic', margin: '0 0 12px 0', color: '#00695c' }}>
                            {item.result.species.scientific_name}
                          </p>
                          
                          <div style={{ textAlign: 'left', marginBottom: '12px' }}>
                            <p style={{ fontSize: '13px', margin: '4px 0', display: 'flex', justifyContent: 'space-between' }}>
                              <strong>🌊 Habitat:</strong> 
                              <span style={{ color: '#0288d1' }}>{item.result.species.habitat}</span>
                            </p>
                            <p style={{ fontSize: '13px', margin: '4px 0', display: 'flex', justifyContent: 'space-between' }}>
                              <strong>🌍 Region:</strong> 
                              <span style={{ color: '#00acc1' }}>{item.result.species.region}</span>
                            </p>
                            <p style={{ fontSize: '13px', margin: '4px 0', display: 'flex', justifyContent: 'space-between' }}>
                              <strong>🦋 Status:</strong> 
                              <span style={{ 
                                color: item.result.species.conservation === 'Least Concern' ? '#00897b' :
                                       item.result.species.conservation === 'Near Threatened' ? '#ff8f00' :
                                       item.result.species.conservation === 'Vulnerable' ? '#f57c00' :
                                       item.result.species.conservation === 'Endangered' ? '#d32f2f' :
                                       item.result.species.conservation === 'Critically Endangered' ? '#b71c1c' : '#00695c',
                                fontWeight: 'bold'
                              }}>
                                {item.result.species.conservation}
                              </span>
                            </p>
                            <p style={{ fontSize: '13px', margin: '4px 0', display: 'flex', justifyContent: 'space-between' }}>
                              <strong>🎯 Match:</strong> 
                              <span style={{ 
                                color: item.result.confidence > 0.8 ? '#00897b' : 
                                       item.result.confidence > 0.5 ? '#ff8f00' : '#d32f2f',
                                fontWeight: 'bold'
                              }}>
                                {Math.round(item.result.confidence * 100)}%
                              </span>
                            </p>
                          </div>
                          
                          <div style={{ 
                            borderTop: '1px solid rgba(0, 105, 148, 0.2)', 
                            paddingTop: '8px',
                            fontSize: '11px', 
                            color: '#666' 
                          }}>
                            Sequence #{item.id} • Location: {item.result.species.coordinates.lat.toFixed(1)}°, {item.result.species.coordinates.lng.toFixed(1)}°
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  )
                )}
              </MapContainer>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default DnaAnalyzer;