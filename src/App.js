import React, { useState, useEffect } from 'react';
import TokenList from './components/TokenList';
import TokenDetail from './components/TokenDetail';
import axios from 'axios';

function App() {
  const [tokens, setTokens] = useState([]);
  const [selectedToken, setSelectedToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTokens();
  }, []);

  const fetchTokens = async () => {
    try {
      const response = await axios.get('/api/tokens');
      setTokens(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching tokens:', error);
      setLoading(false);
    }
  };

  const handleTokenSelect = async (tokenId) => {
    try {
      const response = await axios.get(`/api/tokens/${tokenId}`);
      setSelectedToken(response.data);
    } catch (error) {
      console.error('Error fetching token details:', error);
    }
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading tokens...</div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>TradingView Token Display</h1>
      </header>
      <main className="app-main">
        <div className="token-container">
          <div className="token-list-section">
            <h2>Token List</h2>
            <TokenList 
              tokens={tokens} 
              onTokenSelect={handleTokenSelect}
              selectedTokenId={selectedToken?.id}
            />
          </div>
          <div className="token-detail-section">
            <h2>Token Details</h2>
            {selectedToken ? (
              <TokenDetail token={selectedToken} />
            ) : (
              <div className="no-token-selected">
                <p>Click on a token name to view detailed information</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
