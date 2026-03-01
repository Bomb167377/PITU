import * as dotenv from 'dotenv';
import { MarketApi, EventsApi, Configuration } from 'kalshi-typescript';
import { BalanceEngine } from './api/PortfolioApi';

import { env } from 'process';


// Load environment variables from .env file
dotenv.config();

// Configuration Setup
const config = new Configuration({
  apiKey: process.env.KALSHI_API_KEY, // From Kalshi settings
  privateKeyPath: process.env.KALSHI_PRIVATE_KEY_PATH, // Path to your downloaded .key file
  basePath: 'https://api.elections.kalshi.com/trade-api/v2' // Primary API endpoint
});

// Initialize and run the BalanceEngine
const engine = new BalanceEngine(config);
// engine.startMonitoring(100); // Check every 0.1 seconds

const marketInstance = new MarketApi(config);
const eventsInstance = new EventsApi(config);

async function fetchSportsMarkets() {
  const response = await eventsInstance.getEvents();
  const sportsMarkets = response.data.events.filter(event => event.category === 'Sports'); 
  console.log('Active Sports Markets:', sportsMarkets);
}

// Fetch and log active sports markets
fetchSportsMarkets();