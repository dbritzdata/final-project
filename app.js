const express = require('express');
const chalk = require('chalk');
const debug = require('debug')('app');
const morgan = require('morgan');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(morgan('tiny'));

// 1. Default route: displays houses currently on the market
app.get('/', (req, res) => 
{
  res.send('<h1>Houses currently on the market</h1>');
});

// 2. Add a house and redirect back to default route (/)
app.get('/house/add', function (req, res)
{
  res.redirect('/');
});

// 3. Delete a house and redirect back to default route (/)
app.get('/house/:houseId/delete', function (req, res) 
{
  res.redirect('/');
});

// 4. Display bids for a specific house
app.get('/house/:houseId/bids', function (req, res) 
{
  res.send('<h1>Bids of house displayed here</h1>');
});

// 5. Add a bid to a house and redirect to that house's bids page
app.get('/house/:houseId/bid/add', function (req, res) 
{
  const { houseId } = req.params;
  res.redirect(`/house/${houseId}/bids`);
});

// 6. Delete a bid from a house and redirect to that house's bids page
app.get('/house/:houseId/bid/:bidId/delete', function (req, res)
{
  const { houseId } = req.params;
  res.redirect(`/house/${houseId}/bids`);
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => 
{
  debug(`listening on port ${chalk.green(PORT)}`);
});