import express from 'express';
import fs from 'fs';

const PORT = 3000;
const app = express();
app.use(express.json());

app.get("/" , (req,res)=>{
    res.send("Welcome to product api");
});

app.get("/products" , (req,res)=>{
    fs.readFile("product.json", "utf-8", (err,data)=>{
        if(err){
            res.status(500).send("error reading file");
        }else{
            // const products = JSON.parse(data);
            // res.json(products);
            res.type("application/json").send(data);
        }
    });
});

app.listen(PORT , ()=>{
    console.log(`server is running on port ${PORT}`);
});