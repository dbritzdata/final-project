const mongoose = require('mongoose');


const houseSchema = new mongoose.Schema(
{ 
    "houseInfo": 
    {
        "address": 
        {
            "street": String,
            "city": String,
            "country": String
        },
        "description": String, 
        "askingPrice": Number,
        "image": String
    },
    "bids": 
    [{
        "name": String, 
        "amount": Number
    }]
});


module.exports = mongoose.model('House', houseSchema, 'Housing');