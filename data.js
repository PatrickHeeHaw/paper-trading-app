const Alpaca = require('@alpacahq/alpaca-trade-api');

const alpaca = new Alpaca({
  keyId: 'PKX2KOUAWKEE4SU44TDN3UCR6D',
  secretKey: 'EwCVDRzRxZXEg9TG4fmUBy4gKRisBhsu8LLvYru4n1or',
  paper: true, // This ensures you are using the sandbox environment
});

async function getStockInfo(symbol) {
  try {
    // 1. Get Account Information (Your virtual bankroll)
    const account = await alpaca.getAccount();
    console.log(`Current Buying Power: $${account.buying_power}`);

    // 2. Get the latest trade price for a specific stock
    const lastTrade = await alpaca.getLatestTrade(symbol);
    console.log(`The latest price for ${symbol} is: $${lastTrade.Price}`);
    
    // Logic for your app: 
    // If (account.buying_power > lastTrade.Price * quantity) { Allow Trade }
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

getStockInfo('AAPL');