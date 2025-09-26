import React from 'react';

const TokenList = ({ tokens, onTokenSelect, selectedTokenId }) => {
  return (
    <div className="token-list">
      {tokens.map((token) => (
        <div 
          key={token.id} 
          className={`token-item ${selectedTokenId === token.id ? 'selected' : ''}`}
          onClick={() => onTokenSelect(token.id)}
        >
          <div className="token-info">
            <div className="token-header">
              <span className="token-name">{token.name}</span>
              <span className="token-symbol">({token.symbol})</span>
            </div>
            <div className="token-price">
              <span className="price">${token.price.toLocaleString()}</span>
              <span className={`change ${token.change24h >= 0 ? 'positive' : 'negative'}`}>
                {token.change24h >= 0 ? '+' : ''}{token.change24h.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TokenList;
