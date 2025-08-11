const { MongoClient } = require('mongodb');
const cors = require('cors')
const express = require('express')
const bodyParser= require("body-parser")
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
const dbName = 'passOP';
const app = express()
const port = 3000

app.use(cors())
app.use(bodyParser.json())
client.connect();


app.get('/', async (req, res) => {
  client.connect();
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.find({}).toArray();
  res.json(findResult)
  console.log(findResult)
})

app.post('/', async (req, res) => {
  client.connect();
  const password=req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.insertOne(password);
  res.send({success: true})
})
app.delete('/', async (req, res) => {
  client.connect();
  const password=req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.deleteOne(password);
  res.send({success: true})
})


app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})

