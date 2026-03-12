const express = require("express");
const mongoose = require('mongoose');
const vendorRoutes = require('./routes/vendorRoutes');
const bodyParser = require('body-parser');
const firmRoutes = require('./routes/firmRoutes');
const productRoutes = require('./routes/productRoutes');
const cors = require('cors');
const path = require('path')

const app = express()

app.use(cors())

mongoose.connect('mongodb+srv://saikadali413_db_user:MNvnAfjIoDq6MtqV@smoochdatabase.huyqups.mongodb.net/?appName=Smoochdatabase')
    .then(() => console.log("Database connected successfully"))
    .catch(() => console.log("Not connected"))

app.use(bodyParser.json());
app.use('/vendor', vendorRoutes);
app.use('/firm', firmRoutes)
app.use('/product', productRoutes);
app.use('/uploads', express.static('uploads'));

app.listen(2000, () => {
    console.log(`Server started`);
});
