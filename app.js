const express = require('express');
const chalk = require('chalk');
const debug = require('debug')('app');
const morgan = require('morgan');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

// Tell Express to use EJS templates inside the "views" folder
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(morgan('tiny'));
app.use(express.static(path.join(__dirname, 'public')));

//Holds a temporary sample description for all houses (matching the Houses screenshot)
const defaultDescription =
  "Fabulous investment!! A superb detached Victorian property on one of the town's finest roads, within easy reach of your favorite vacation spot. The property has in excess of 6000 sq/ft of accommodation, a driveway and landscaped garden.";

const candleWood = 
  "A beautiful 4-bedroom house located in the heart of Cabot Cove, Maine. This is the former home of a world famous mystery writer and is most definitely not cursed.";

const houses = 
[
  { id: 1, address: '12 Valley of Kings, Geneva', country: 'Switzerland', price: 900000, description: defaultDescription },
  { id: 2, address: '89 Road of Forks, Bern', country: 'Switzerland', price: 500000, description: defaultDescription },
  { id: 3, address: 'Grote Hof 12, Amsterdam', country: 'The Netherlands', price: 200500, description: defaultDescription },
  { id: 4, address: 'Meel Kade 321, The Hague', country: 'The Netherlands', price: 259500, description: defaultDescription },
  { id: 5, address: 'Oude Gracht 32, Utrecht', country: 'The Netherlands', price: 400500, description: defaultDescription },
  { id: 6, address: '698 Candlewood Lane, Cabot Cove ME', country: 'United States', price: 1850000, description: candleWood },
];

// Temporary sample bids (matching the Bids screenshot)
const bids = 
[
  { id: 1, bidder: 'Sonia Reading', amount: 200000 },
  { id: 2, bidder: 'Dick Johnson', amount: 202400 },
  { id: 3, bidder: 'Roland', amount: 203000 },
  { id: 4, bidder: 'Lt. Columbo', amount: 199999}
];

//Route for displaying all houses: renders views/index.ejs
app.get('/', function (req, res) 
{
  res.render('index', { houses }); //Home page
});

//Route for adding a house: renders views/add-house.ejs
app.get('/house/add', function (req, res) 
{
  res.redirect('/');  //Temporarily redirect to home page, since we don't have a database to delete from
});

//Route for deleting a house: redirects to the home page
app.get('/house/:houseId/delete', function (req, res) 
{
  res.redirect('/'); //Temporarily redirect to home page, since we don't have a database to delete from
});

//Route for displaying bids for a specific house: renders views/bids.ejs
app.get('/house/:houseId/bids', function (req, res) 
{
  const houseId = Number(req.params.houseId);
  const house = houses.find((h) => h.id === houseId) || houses[0];
  res.render('bids', { house, bids });
});

//Route for adding bids: Add a bid to a house and redirect to that house's bids page
app.get('/house/:houseId/bid/add', function (req, res) 
{
  const { houseId } = req.params;
  res.redirect(`/house/${houseId}/bids`);
});

//Route for deleting a bid: Delete a bid from a house and redirect to that house's bids page
app.get('/house/:houseId/bid/:bidId/delete', function (req, res) 
{
  const { houseId } = req.params;
  res.redirect(`/house/${houseId}/bids`);
});

app.listen(PORT, () => {
  debug(`listening on port ${chalk.green(PORT)}`);
});