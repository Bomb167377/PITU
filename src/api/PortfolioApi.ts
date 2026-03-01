import { Configuration, PortfolioApi } from 'kalshi-typescript';

class BalanceEngine {
  private portfolioApi: PortfolioApi;

  constructor(config: Configuration) {
    this.portfolioApi = new PortfolioApi(config);
  }

  /**
   * Fetches the current balance and portfolio value.
   * Note: Kalshi returns values in CENTS.
   */
  async getCurrentBalance() {
    try {
      const response = await this.portfolioApi.getBalance();
      console.log('Raw API Response:', response.data);
      const balanceInCents = response.data.balance || 0;
      const portfolioValueInCents = response.data.portfolio_value || 0;

      return {
        cashBalance: balanceInCents / 100,
        totalPortfolioValue: portfolioValueInCents / 100,
        timestamp: new Date(response.data.updated_ts * 1000).toLocaleString()
      };
    } catch (error) {
      console.error('Error fetching Kalshi balance:', error);
      return null;
    }
  }

  /**
   * Starts a monitoring loop
   */
  async startMonitoring(intervalMs: number = 60000) {
    console.log('Balance Monitoring Engine started...');
    
    setInterval(async () => {
      const data = await this.getCurrentBalance();
      if (data) {
        console.log(`[${data.timestamp}] Cash: $${data.cashBalance.toFixed(2)} | Total: $${data.totalPortfolioValue.toFixed(2)}`);
      }
    }, intervalMs);
  }
}

export { BalanceEngine };
