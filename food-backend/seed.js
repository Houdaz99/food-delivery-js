const fs = require("fs");
const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);
const dbName = "foodDB";

async function seed() {
    await client.connect();
    const db = client.db(dbName);
    const items = db.collection("items");

    const data = JSON.parse(fs.readFileSync("products.json", "utf-8"));

    await items.deleteMany({});
    await items.insertMany(data);

    console.log("Produits insérés dans MongoDB");
    client.close();
}

seed();
