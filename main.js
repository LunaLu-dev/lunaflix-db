const { MongoClient } = require('mongodb');
const http = require('http');
const url = require('url');

const uri = 'mongodb://10.0.2.172:7002/?directConnection=true';

const client = new MongoClient(uri);

const database = client.db("wishlist");

async function main() {
    const server = http.createServer(async (req, res) => {

        res.statusCode = 200;

        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");


        const query = url.parse(req.url, true).query;
        const {get} = query;

        const page = req.query.page || 0;
        const resultsPerPage = 20;

        try {
            let response_value;
            res.writeHead(200, { 'Content-Type': 'text/plain' });
            if(get === "movies"){
                response_value = await GetMovies();
            }

            console.log(response_value);
            res.end(JSON.stringify(response_value));
        } catch (error) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Internal Server Error');
        }
    });

    const PORT = 7001;
    const HOST = '10.0.2.172';
    server.listen(PORT, () => {
        console.log(`Server running on ${HOST}:${PORT}`);
    });
}

async function GetMovies() {
    const categoriesCursor = database.collection("jellyfin").find().limit(resultsPerPage).skip(page);
    return await categoriesCursor.toArray(); // Return categories
}

void main();

