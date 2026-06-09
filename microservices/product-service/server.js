const express = require('express');
const app = express();

app.use(express.json());

const data = require('./db.json');
let products = data.products;

app.get('/products', (req,res) => {
    res.json(products);
});

app.get('/products/:id', (req,res) => {
    const id = parseInt(req.params.id);

    const product = products.find(prod => prod.id === id);

    if(!product){
        return res.status(400).json({message: 'Produit non trouvé'});
    }

    res.json(product);
})

app.post('/product', (req,res) => {
    const { name,price } = req.body;

    const newProduct = {
        id: products.length + 1,
        name,
        price
    };

    products.push(newProduct);
});

app.listen(4001, () => {
    console.log('server running in http://localhost:4001');
})