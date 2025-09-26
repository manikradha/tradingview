# TradingView Token Display

A React-based application that displays cryptocurrency tokens with detailed information. Users can click on token names to view comprehensive data on the right side of the interface.

## Environment Requirements

- **Node.js**: v20.15+
- **Python**: v3.11+

## Features

- Interactive token list display
- Click functionality to show detailed token information
- Responsive design with modern UI
- Real-time token data display
- Professional TradingView-style interface

## Project Structure

```
tradingview/
├── public/
│   └── index.html
├── server/
│   ├── index.js          # Express server
│   └── tokenData.js      # Token data management
├── src/
│   ├── components/
│   │   ├── TokenList.js  # Token list component
│   │   └── TokenDetail.js # Token detail component
│   ├── styles/
│   │   └── App.css       # Application styles
│   ├── App.js            # Main application component
│   └── index.js          # Application entry point
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1. Clone or download the project
2. Navigate to the project directory:
   ```bash
   cd tradingview
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Usage

1. Start the application:
   ```bash
   npm start
   ```
2. Open your browser and navigate to `http://localhost:3000`
3. Click on any token name in the list to view its detailed information on the right side

## Development

The application uses:
- **Frontend**: React with modern JavaScript/TypeScript
- **Backend**: Express.js server for API endpoints
- **Styling**: Custom CSS with responsive design
- **Data**: Mock cryptocurrency token data

## API Endpoints

- `GET /api/tokens` - Retrieve all tokens
- `GET /api/tokens/:id` - Retrieve specific token details

## Key Components

### TokenList
Displays a list of available tokens with clickable names.

### TokenDetail
Shows comprehensive information about the selected token including:
- Token name and symbol
- Current price
- Market cap
- Volume
- Price change percentages
- Additional metadata

## Running the Application

After running `npm start`, the application will:
1. Start the Express server on port 3001
2. Start the React development server on port 3000
3. Automatically open the browser to the application

## Features Demonstration

The application demonstrates:
- Clean, professional interface
- Responsive token list
- Interactive click functionality
- Detailed token information display
- Modern UI design principles

## Notes

This project uses only shared/open-source technologies and does not rely on external proprietary assets or projects.
