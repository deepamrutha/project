import express from 'express';
import cors from 'cors';
import {MongoClient} from 'mongodb';

const app = express();
app.use(cors());  //Enable Cross Origin
app.use(express.json()); //Enable JSON for transactions

const url = "mongodb+srv://2400031965:2400031965@cluster0.rxbafu0.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const dbName = "erp";

const client = new MongoClient(url);

const PORT = 5000;
app.listen(PORT, ()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});

//Testing Service
app.get("/", async (req, res)=>{
    res.status(200).json("Hello World from Express JS");
});

//SIGN UP OPERATION
app.post("/signup", async (req, res)=>{
    try
    {
        client.connect(); //eshtablish connection with mongodb
        const db = client.db(dbName); //connecting with the database

        db.collection("users").insertOne(req.body); //INSERT

        res.status(200).json("Registered Successfully");

    }catch(err)
    {
        console.log(err);
    }finally
    {
         client.close(); //close the connection
    }
    
});