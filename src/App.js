import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [formData, setFormData] = useState({
    bust: '',
    waist: '',
    hips: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // YouTube video IDs for each body type
  const videoRecommendations = {
    'hourglass': '6SgYcD0eeys?si=mhnB87ZsXs1Lu9h2',
    'pear': 'lSkWz1Jh6II?si=sOVqynL8ocTXWJbt',
    'apple': 'YgTz1I3TT6w?si=pqhbkbHnaywx09FL',
    'rectangle': 'sP_3NDWST4U?si=nKHw5Mu-jQs1-hpO',
    'inverted triangle': 'cnVis01sGps?si=73__93Ta63woJYyp'
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.bust || !formData.waist || !formData.hips) {
      setError('Please fill in all measurements');
      return;
    }

    const bust = parseFloat(formData.bust);
    const waist = parseFloat(formData.waist);
    const hips = parseFloat(formData.hips);

    if (bust <= 0 || waist <= 0 || hips <= 0) {
      setError('Please enter valid measurements');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const bodyType = predictBodyType(bust, waist, hips);

      setTimeout(() => {
        setResult({
          bodyType: bodyType,
          videoId: videoRecommendations[bodyType.toLowerCase()] || 'dQw4w9WgXcQ'
        });
        setLoading(false);
      }, 1000);
    } catch (err) {
      setError('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  // Prediction logic
  const predictBodyType = (bust, waist, hips) => {
    if (hips - bust >= 3 && hips > bust && waist < hips - 8) {
      return 'Pear';
    }

    if (Math.abs(bust - hips) <= 2 && waist <= (bust + hips) / 2 - 8) {
      return 'Hourglass';
    }

    if (bust - hips >= 3 && bust > hips && waist < bust - 8) {
      return 'Inverted Triangle';
    }

    if (waist >= bust - 2 && waist >= hips - 2) {
      return 'Apple';
    }

    return 'Rectangle';
  };

  const handleReset = () => {
    setFormData({ bust: '', waist: '', hips: '' });
    setResult(null);
    setError('');
  };

  return (
    <div className="container">
      <div className="appWrapper">
        <header className="header">
          <h1 className="title">✨ Discover Your Body Type ✨</h1>
          <p className="subtitle">Find your perfect style with personalized fashion advice</p>
        </header>

        {!result ? (
          <div className="formContainer">
            <div className="form">
              <div className="inputGroup">
                <label htmlFor="bust" className="label">
                  <span className="labelText">Bust</span>
                  <span className="labelUnit">inches</span>
                </label>
                <input
                  type="number"
                  id="bust"
                  name="bust"
                  value={formData.bust}
                  onChange={handleChange}
                  className="input"
                  placeholder="e.g., 36"
                  step="0.1"
                  min="0"
                />
              </div>

              <div className="inputGroup">
                <label htmlFor="waist" className="label">
                  <span className="labelText">Waist</span>
                  <span className="labelUnit">inches</span>
                </label>
                <input
                  type="number"
                  id="waist"
                  name="waist"
                  value={formData.waist}
                  onChange={handleChange}
                  className="input"
                  placeholder="e.g., 28"
                  step="0.1"
                  min="0"
                />
              </div>

              <div className="inputGroup">
                <label htmlFor="hips" className="label">
                  <span className="labelText">Hips</span>
                  <span className="labelUnit">inches</span>
                </label>
                <input
                  type="number"
                  id="hips"
                  name="hips"
                  value={formData.hips}
                  onChange={handleChange}
                  className="input"
                  placeholder="e.g., 38"
                  step="0.1"
                  min="0"
                />
              </div>

              {error && <div className="errorMessage">{error}</div>}

              <button
                onClick={handleSubmit}
                className={`submitButton ${loading ? 'submitButtonDisabled' : ''}`}
                disabled={loading}
              >
                {loading ? '✨ Analyzing...' : '💫 Discover My Style'}
              </button>
            </div>

            <div className="infoCard">
              <div className='info-cc'>
                <h3 className="infoTitle">📏 How to Measure</h3>
                <div className="infoList">
                  <div className="infoItem"><strong>Bust:</strong> Measure around the fullest part of your chest</div>
                  <div className="infoItem"><strong>Waist:</strong> Measure around your natural waistline</div>
                  <div className="infoItem"><strong>Hips:</strong> Measure around the fullest part of your hips</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="resultContainer">
            <div className="resetDiv">
              <button onClick={handleReset} className="resetButton">
                🔄 Try Another Measurement
              </button>
            </div>

            <div className="resultCard">
              <h2 className="resultTitle">Your Body Type</h2>
              <div className="bodyTypeBadge">{result.bodyType}</div>
              <p className="resultDescription">
                Watch this personalized style guide to learn how to dress for your beautiful {result.bodyType.toLowerCase()} shape!
              </p>
            </div>

            <div className="videoContainer">
              <iframe
                className="videoFrame"
                src={`https://www.youtube.com/embed/${result.videoId}`}
                title="Style Guide Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
