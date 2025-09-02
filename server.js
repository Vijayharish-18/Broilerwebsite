const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/freshbroilers', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

// Define Order Schema
const orderSchema = new mongoose.Schema({
    name: String,
    phone: String,
    email: String,
    address: String,
    city: String,
    pincode: String,
    cart: Array,
    payment: Object
});

const Order = mongoose.model('Order', orderSchema);

// API endpoint to save order
app.post('/api/order', async (req, res) => {
    try {
        const order = new Order(req.body);
        await order.save();
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// API endpoint to get all orders
app.get('/api/orders', async (req, res) => {
    try {
        const orders = await Order.find();
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Health check
app.get('/', (req, res) => {
    res.send('Backend is running!');
});

// Start server
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});