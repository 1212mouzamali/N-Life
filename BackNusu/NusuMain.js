require('dotenv').config();
const express = require('express');
const path = require('path');
const morgan = require('morgan');
const cors = require('cors');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const adminController = require('./controllers/adminController');

const connectDB = require('./config/db');
connectDB().then(() => {
  // Seed admins after DB connection
  adminController.seedAdmins();
});

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Static folder
app.use(express.static(path.join(__dirname, 'public')));

// Routes - Existing
app.use('/api/category-images', require('./routes/categoryRoutes'));


const banner1Routes = require('./routes/banner1Route');
app.use('/api/banner1', banner1Routes);

const banner2Routes = require('./routes/banner2Route');
app.use('/api/banner2', banner2Routes);

const banner3Routes = require('./routes/banner3Route');
app.use('/api/banner3', banner3Routes);


const contactRoutes = require('./routes/contactRoute');
app.use('/api/contact', contactRoutes);

const megaRoutes = require('./routes/megaRoute');
app.use('/api/mega', megaRoutes);


const comboRoutes = require('./routes/comboRoute');
app.use('/api/combo', comboRoutes);


const suppRoutes = require('./routes/suppRoute');
app.use('/api/supp', suppRoutes);

const aqRoutes = require('./routes/aqRoute');
app.use('/api/aq', aqRoutes);

const aqtRoutes = require('./routes/aqtRoute');
app.use('/api/aqt', aqtRoutes);


const bodyRoutes = require('./routes/bodyRoute');
app.use('/api/body', bodyRoutes);

const redemptionRoutes = require('./routes/RedeemRoutes');
app.use('/api/redemptions', redemptionRoutes);

const banner4Routes = require('./routes/banner4Route');
app.use('/api/banner4', banner4Routes);
const comboProductsRoutes = require('./routes/comboProductsRoutes');
app.use('/api/combo-products', comboProductsRoutes);
const singleProductsRoutes = require('./routes/singleProductsRoutes');
app.use('/api/single-products', singleProductsRoutes);
const brandProductsRoutes = require('./routes/brandProductsRoutes');
app.use('/api/brand-products', brandProductsRoutes);


const dailyProductsRoutes = require('./routes/dailyProductsRoutes');
app.use('/api/daily-products', dailyProductsRoutes);



const dealRoutes = require('./routes/dealRoute');
app.use('/api/deal', dealRoutes);
const catbannRoutes = require('./routes/catbannRoute');
app.use('/api/catbann', catbannRoutes);
const categoryProductsRoutes = require('./routes/categoryProductsRoutes');
app.use('/api/category-products', categoryProductsRoutes);


const loginRoutes = require('./routes/loginRoute');
app.use('/api/loginimg', loginRoutes);

const messageRoutes = require('./routes/messageRoute');
app.use('/api/messages', messageRoutes);

const authRoutes = require('./routes/authRoutes');
app.use('/api', authRoutes);

const subscriberRoutes = require('./routes/subscriberRoutes');
app.use('/api/subscribe', subscriberRoutes);

const checkoutRoutes = require('./routes/checkoutRoute');
app.use('/api/checkout', checkoutRoutes);

// NEW: PDF Routes
const pdfRoutes = require('./routes/pdfRoutes'); // Create this file
app.use('/api/pdf', pdfRoutes);

const searchRouter = require('./routes/search');
app.use('/api/search', searchRouter);

const blogRoutes = require('./routes/blogRoutes');

// Add after other route declarations
app.use('/api/blogs', blogRoutes);

const titleRoutes = require('./routes/titleRoutes');

// ... after app initialization
app.use('/api/titles', titleRoutes);

const healthRoutes = require('./routes/healthRoutes');

// ... after app initialization
app.use('/api/health', healthRoutes);


const vitamRoutes = require('./routes/VitamRoutes');

// ... after app initialization
app.use('/api/vitam', vitamRoutes);
// Stripe Payment Intent Route
const adminRoutes = require('./routes/adminRoutes');
app.use('/api/admin', adminRoutes);

// Protected dashboard route
app.get('/dashboard', adminController.requireAuth, (req, res) => {
  res.json({ message: `Welcome ${req.admin.email}` });
});

const ratesRouter = require('./routes/rates.routes');
app.use('/api/exchange-rates', ratesRouter);


const questionRoutes = require('./routes/questionRoutes');
app.use('/api/questions', questionRoutes);


app.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount, currency } = req.body;
    
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100,
      currency: currency || 'usd',
    });

    res.status(200).json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});