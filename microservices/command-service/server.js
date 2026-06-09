const express = require('express');
const app = express();

app.use(express.json());

const data = require('./db.json');
let orders = data.orders;

app.get('/commands', (req,res) => {
    res.json(orders)
});

app.get('/command/:id', (req,res) => {
    const id = parseInt(req.params.id);

    const order = orders.find(o => o.id === id);

    if(!order){
        return res.status(400).json({message: 'commande non trouvé'}); 
    }

    res.json(order);
})

app.post('/command', (req,res) => {
    const { customer } = req.body;
    const products = [1, 2];

    const newOrder = {
        id: orders.length + 1,
        customer,
        products
    }

    orders.push(newOrder);
})

app.listen(4002, () => {
    console.log('Server connected');
})
