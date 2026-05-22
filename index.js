const express = require('express');
const mongoose = require('mongoose');
const Product = require('./models/product.model.js');
const app = express();
const productRoutes = require('./routes/product.route.js');
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
    res.send('WORKING GOOD!');
});

mongoose.connect("mongodb://garvit10singh_db_user:dBd2mOywH5aSze23@ac-gj2vdag-shard-00-00.az1ptgb.mongodb.net:27017,ac-gj2vdag-shard-00-01.az1ptgb.mongodb.net:27017,ac-gj2vdag-shard-00-02.az1ptgb.mongodb.net:27017/?ssl=true&replicaSet=atlas-2wpttu-shard-0&authSource=admin&appName=BackendDB")
    .then(() => {
        console.log("Connected to MongoDB");
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error("Error connecting to MongoDB:", err);
    });