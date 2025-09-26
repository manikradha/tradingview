import React from 'react';

const TokenDetail = ({ token }) => {
  const formatNumber = (num) => {
    if (num >= 1e9) {
      return (num / 1e9).toFixed(2) + 'B';
    }
    if (num >= 1e6) {
      return (num / 1e6).toFixed(2) + 'M';
    }
    if (num >= 1e3) {
      return (num / 1e3).toFixed(2) + 'K';
    }
    return num.toLocaleString();
  };

  const formatCurrency = (num) => {
    return `$${num.toLocaleString()}`;
  };

  return (
    <div className="token-detail">
      <div className="token-detail-header">
        <div className="token-title">
          <h3>{token.name}</h3>
          <span className="token-detail-symbol">{token.symbol}</span>
        </div>
        <div className="token-price-large">
          {formatCurrency(token.price)}
        </div>
      </div>

      <div className="token-stats">
        <div className="stat-row">
          <div className="stat-item">
            <label>Market Cap</label>
            <span className="stat-value">${formatNumber(token.marketCap)}</span>
          </div>
          <div className="stat-item">
            <label>24h Volume</label>
            <span className="stat-value">${formatNumber(token.volume24h)}</span>
          </div>
        </div>

        <div className="stat-row">
          <div className="stat-item">
            <label>24h Change</label>
            <span className={`stat-value ${token.change24h >= 0 ? 'positive' : 'negative'}`}>
              {token.change24h >= 0 ? '+' : ''}{token.change24h.toFixed(2)}%
            </span>
          </div>
          <div className="stat-item">
            <label>7d Change</label>
            <span className={`stat-value ${token.change7d >= 0 ? 'positive' : 'negative'}`}>
              {token.change7d >= 0 ? '+' : ''}{token.change7d.toFixed(2)}%
            </span>
          </div>
        </div>

        <div className="stat-row">
          <div className="stat-item">
            <label>Circulating Supply</label>
            <span className="stat-value">{formatNumber(token.circulatingSupply)} {token.symbol}</span>
          </div>
          <div className="stat-item">
            <label>Total Supply</label>
            <span className="stat-value">{formatNumber(token.totalSupply)} {token.symbol}</span>
          </div>
        </div>

        <div className="stat-row">
          <div className="stat-item">
            <label>All-Time High</label>
            <span className="stat-value">{formatCurrency(token.allTimeHigh)}</span>
          </div>
          <div className="stat-item">
            <label>All-Time Low</label>
            <span className="stat-value">{formatCurrency(token.allTimeLow)}</span>
          </div>
        </div>

        <div className="stat-row">
          <div className="stat-item">
            <label>Rank</label>
            <span className="stat-value">#{token.rank}</span>
          </div>
          <div className="stat-item">
            <label>Last Updated</label>
            <span className="stat-value">{new Date(token.lastUpdated).toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="token-description">
        <h4>About {token.name}</h4>
        <p>{token.description}</p>
      </div>

      <div className="token-links">
        <h4>Links</h4>
        <div className="links-container">
          {token.website && (
            <a href={token.website} target="_blank" rel="noopener noreferrer" className="token-link">
              Website
            </a>
          )}
          {token.whitepaper && (
            <a href={token.whitepaper} target="_blank" rel="noopener noreferrer" className="token-link">
              Whitepaper
            </a>
          )}
          {token.explorer && (
            <a href={token.explorer} target="_blank" rel="noopener noreferrer" className="token-link">
              Explorer
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default TokenDetail;
