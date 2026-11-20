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

// Temporary sample houses (matching the screenshots)
const defaultDescription =
  "A superb detached Victorian property on one of the town's finest roads, within easy reach of Barnes Village. The property has in excess of 6000 sq/ft of accommodation, a driveway and landscaped garden.";

const houses = 
[
  { id: 1, address: '12 Valley of Kings, Geneva', country: 'Switzerland', price: 900000, description: defaultDescription },
  { id: 2, address: '89 Road of Forks, Bern', country: 'Switzerland', price: 500000, description: defaultDescription },
  { id: 3, address: 'Grote Hof 12, Amsterdam', country: 'The Netherlands', price: 200500, description: defaultDescription },
  { id: 4, address: 'Meel Kade 321, The Hague', country: 'The Netherlands', price: 259500, description: defaultDescription },
  { id: 5, address: 'Oude Gracht 32, Utrecht', country: 'The Netherlands', price: 400500, description: defaultDescription },
];

// Temporary sample bids (matching the Bids screenshot)
const bids = 
[
  { id: 1, bidder: 'Sonia Reading', amount: 200000 },
  { id: 2, bidder: 'Dick Johnson', amount: 202400 },
  { id: 3, bidder: 'Roland', amount: 203000 },
];

// 1. Default route: renders views/index.ejs with our houses array
app.get('/', (req, res) => {
  res.render('index', { houses });
});

// 2. Add a house and redirect back to default route (/)
app.get('/house/add', (req, res) => {
  res.redirect('/');
});

// 3. Delete a house and redirect back to default route (/)
app.get('/house/:houseId/delete', (req, res) => {
  res.redirect('/');
});

// 4. Display bids for a specific house: renders views/bids.ejs
app.get('/house/:houseId/bids', (req, res) => {
  const houseId = Number(req.params.houseId);
  const house = houses.find((h) => h.id === houseId) || houses[0];
  res.render('bids', { house, bids });
});

// 5. Add a bid to a house and redirect to that house's bids page
app.get('/house/:houseId/bid/add', (req, res) => {
  const { houseId } = req.params;
  res.redirect(`/house/${houseId}/bids`);
});

// 6. Delete a bid from a house and redirect to that house's bids page
app.get('/house/:houseId/bid/:bidId/delete', (req, res) => {
  const { houseId } = req.params;
  res.redirect(`/house/${houseId}/bids`);
});

app.listen(PORT, () => {
  debug(`listening on port ${chalk.green(PORT)}`);
});