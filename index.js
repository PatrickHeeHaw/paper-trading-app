const Alpaca = require('@alpacahq/alpaca-trade-api');

const alpaca = new Alpaca({
  keyId: 'PKX2KOUAWKEE4SU44TDN3UCR6D', 
  secretKey: 'EwCVDRzRxZXEg9TG4fmUBy4gKRisBhsu8LLvYru4n1or',
  paper: true, 
});

async function checkPrice() {
  try {
    const lastTrade = await alpaca.getLatestTrade('TSLA');
    console.log(`------------------------------------`);
    console.log(`SUCCESS! The current price of TSLA is: $${lastTrade.Price}`);
    console.log(`------------------------------------`);
  } catch (error) {
    console.error("Connection failed. Check your API keys!");
  }
}

checkPrice();