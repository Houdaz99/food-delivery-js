const http = require("http");
const { MongoClient } = require("mongodb");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const mongoUrl = "mongodb://127.0.0.1:27017";
const client = new MongoClient(mongoUrl);
const dbName = "foodDB";
const JWT_SECRET = "secret123";

async function start() {
    await client.connect();
    const db = client.db(dbName);
    const users = db.collection("users");
    const items = db.collection("items");

    const server = http.createServer(async (req, res) => {
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type");
        res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");

        if (req.method === "OPTIONS") {
            res.writeHead(200);
            return res.end();
        }

        // ========= SIGNUP =========
        if (req.url === "/signup" && req.method === "POST") {
            let body = "";
            req.on("data", chunk => body += chunk);
            req.on("end", async () => {
                const { name, email, password } = JSON.parse(body);
                const exist = await users.findOne({ email });

                if (exist) {
                    res.writeHead(400);
                    return res.end("Email déjà utilisé");
                }

                const hash = await bcrypt.hash(password, 10);
                await users.insertOne({ name, email, password: hash });

                res.writeHead(200);
                res.end("Compte créé");
            });
        }

        // ========= LOGIN =========
        else if (req.url === "/login" && req.method === "POST") {
            let body = "";
            req.on("data", chunk => body += chunk);
            req.on("end", async () => {
                const { email, password } = JSON.parse(body);
                const user = await users.findOne({ email });

                if (!user || !(await bcrypt.compare(password, user.password))) {
                    res.writeHead(401);
                    return res.end("Identifiants invalides");
                }

                const token = jwt.sign(
                    { id: user._id },
                    JWT_SECRET,
                    { expiresIn: "1h" }
                );

                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ token }));
            });
        }

        // ========= ITEMS (PUBLIC) =========
        else if (req.url === "/items" && req.method === "GET") {
            const data = await items.find().toArray();
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(data));
        }

        else {
            res.writeHead(404);
            res.end("Not Found");
        }
    });

    server.listen(3000, () => {
        console.log("✅ Server running on http://localhost:3000");
    });
}

start();
