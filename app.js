require('dotenv').config();

const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);



const mongoose = require('mongoose');
const express = require('express');
const app=express();
// Parse URL-encoded form data so req.body is populated
app.use(express.urlencoded({ extended: true }));
const chalk = require('chalk');
const debug = require('debug')('app');
const morgan = require('morgan');
const path = require('path');
const multer = require('multer');
const storage = multer.diskStorage
({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, 'public/images'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });


const House = require('./models/House');

const PORT = process.env.PORT || 4000;

// Tell Express to use EJS templates inside the "views" folder
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(morgan('tiny'));
app.use(express.static(path.join(__dirname, 'public')));


console.log("MONGODOB_URI = " + process.env.MONGODB_URI);

// Database connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Temporary sample bids (matching the Bids screenshot)
// const bids = 
// [
//   { id: 1, bidder: 'Sonia Reading', amount: 200000 },
//   { id: 2, bidder: 'Dick Johnson', amount: 202400 },
//   { id: 3, bidder: 'Roland', amount: 203000 },
// ];

// Route for displaying all houses: renders views/index.ejs
app.get('/', async function (req, res)
{
  const houses = await House.find();
  res.render('index', { houses });
});


// Route for displaying the form to add a new house: renders views/add-house.ejs
app.get('/house/add', function (req, res)
{
  console.log('hit /house/add');
  res.render('add-house');
});

//Route for handling the form submission to add a new house: redirects to the home page
app.post('/house/add', upload.single('image'),  async function (req, res)
{
  try
  {
    const newHouse = new House(
    {
      houseInfo:
      {
        address:
        {
          street: req.body.street,
          city: req.body.city,
          state: req.body.state,
          zip: req.body.zip,
          country: req.body.country
        },
        description: req.body.description,
        bedrooms: req.body.bedrooms,
        bathrooms: req.body.bathrooms,
        sqft: req.body.sqft,
        askingPrice: req.body.askingPrice,
        status: req.body.status,
        image: req.file ? `req.file.filename` : null
      },
      bids: []
    });

    await newHouse.save();
    res.redirect('/');
  }
  catch (err)
  {
    console.error('Error adding house:', err);
    res.status(500).send('Error adding house');
  }
});


// Route for deleting a house: redirects to the home page
app.get('/house/:houseId/delete', async function (req, res)
{
  try
  {
    await House.findByIdAndDelete(req.params.houseId);
    res.redirect('/');
  }
  catch (err)
  {
    console.error('Error deleting house:', err);
    res.status(500).send('Error deleting house');
  }
});

// Route for displaying bids for a specific house: renders views/bids.ejs
app.get('/house/:houseId/bids', async function (req, res) 
{
  try
  {
    const house = await House.findById(req.params.houseId);
    res.render('bids', { house: house, bids: house.bids || [] });
  } catch (err)
  {
    console.error('Error fetching house:', err);
    res.status(500).send('Error fetching house');
  }
});

// Route for adding bids: Add a bid to a house and redirect to that house's bids page
app.get('/house/:houseId/bid/add', function (req, res) 
{
  const { houseId } = req.params;
  res.redirect(`/house/${houseId}/bids`);
});


app.get('/house/:houseId/bid/:bidId/edit', async function (req, res) 
{
  const { houseId, bidId } = req.params;
  try
  {
    const house = await House.findById(houseId);    
    const bid = house.bids.id(bidId);
    if (!bid)
    {
      return res.status(404).send('Bid not found');
    }   
  }
  catch (err)
  {
    console.error('Error fetching bid:', err);
    res.status(500).send('Error fetching bid');
  }
});



// Route for deleting a bid: Delete a bid from a house and redirect to that house's bids page
app.get('/house/:houseId/bid/:bidId/delete', function (req, res) 
{
  const { houseId } = req.params;
  res.redirect(`/house/${houseId}/bids`);
});

app.post('/house/:houseId/bid/add', async function (req, res)
{
  const { houseId } = req.params;
  const { name, amount } = req.body;

  try
  {
    const house = await House.findById(houseId);
    house.bids.push({ name, amount });
    await house.save();
    res.redirect(`/house/${houseId}/bids`);
  }
  catch (err)
  {
    console.error('Error adding bid:', err);
    res.status(500).send('Error adding bid');
  }
});


app.get('/house/:houseId/edit', async function (req, res)
{
  const { houseId } = req.params; 
  try
  {
    const house = await House.findById(houseId);
    res.render('edit-house', { house });
  }
  catch (err)
  {
    console.error('Error fetching house:', err);
    res.status(500).send('Error fetching house');
  }
});

app.post('/house/:houseId/edit', upload.single('image'), async function (req, res)
{
  const { houseId } = req.params;
  try
  {
    console.log('POST body:', req.body);
    const house = await House.findById(houseId);
    if (!house) 
    {
      return res.status(404).send('House not found');
    }

    // Update the fields from req.body (use whatever field names your schema has)

    house.houseInfo.address.street = req.body.street;
    house.houseInfo.address.city = req.body.city;
    house.houseInfo.address.state = req.body.state;
    house.houseInfo.address.zip = req.body.zip;
    house.houseInfo.address.country = req.body.country;
    house.houseInfo.askingPrice = req.body.askingPrice;
    house.houseInfo.status = req.body.status;
    house.houseInfo.description = req.body.description;
    house.houseInfo.bedrooms = req.body.bedrooms;
    house.houseInfo.bathrooms = req.body.bathrooms;
    house.houseInfo.sqft = req.body.sqft;

    // Only overwrite the image if a new file was uploaded
    if (req.file) {
      house.houseinfo.image = req.file.filename; // or your image path format
    }

    await house.save();
    res.redirect('/'); // or `/house/${house._id}` if you have a detail page
    }
    catch (err)
    {
    console.error('Error updating house:', err);
    res.status(500).send('Error updating house');
    } 
});

app.listen(PORT, () => {
  debug(`listening on port ${chalk.green(PORT)}`);
});