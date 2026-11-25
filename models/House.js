const mongoose = require('mongoose');

const houseSchema = new mongoose.Schema(
{
  houseInfo:
  {
    address:
    {
      street: String,
      city: String,
      state: String,
      zip: String,
      country: String
    },
    description: String,
    askingPrice: Number,
    image: String
  },
  bids:
  [
    {
      bidder: String,
      amount: Number
    }
  ]
});

module.exports = mongoose.model('House', houseSchema, 'Housing');