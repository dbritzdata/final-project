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
      description: { type: String, trim: true },
      askingPrice: { type: Number,  min: 0 },
      image: String,
      bedrooms: { type: Number, min: 0 },
      bathrooms: { type: Number, min: 0 },
      sqft: { type: Number, min: 0 },
      status: {
        type: String,
        enum: ['For Sale', 'Pending', 'Sold'],
        default: 'For Sale'
      }
    },

    bids: 
    [
      {
        name: String,
        amount: Number
      }
    ]
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('House', houseSchema, 'Housing');