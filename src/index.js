const { MongoClient } = require('mongodb');
const http = require('http');
const url = require('url');

const uri = 'mongodb://10.0.2.172:7007/?directConnection=true';

const client = new MongoClient(uri);

const database = client.db("jellyfin");

let page = 0;
let L_SearchQuery = "";
let show_id = "";

async function index() {
    const server = http.createServer(async (req, res) => {

        res.statusCode = 200;

        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");


        const query = url.parse(req.url, true).query;
        const {get, p, show, SearchQuery} = query;

        page = parseInt(p);
        L_SearchQuery = SearchQuery;
        show_id = show;

        try {
            let response_value;
            res.writeHead(200, { 'Content-Type': 'text/plain' });
            if(get === "movies"){
                response_value = await GetMovies();
            }else if (get === "S_movies"){
                response_value = await SearchMovies();
            }else if (get === "anime"){
                response_value = await GetAnime();
            }else if (get === "S_anime"){
                response_value = await SearchAnime();
            }else if (get === "shows"){
                response_value = await GetShows();
            }else if (get === "seasons"){
                response_value = await GetSeasons();
            }

            //console.log(response_value);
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
    const categoriesCursor = database.collection("jellyfin").find({
        type: 'movie'
    }).sort({name: 1}).limit(20).limit(20).skip(page * 20);
    return await categoriesCursor.toArray(); // Return categories
}

async function SearchMovies() {
    const categoriesCursor = database.collection("jellyfin").find({
        name:{$regex:L_SearchQuery,$options:'i'},
        type: "movie"
    }).sort({name: 1}).limit(20).skip(page * 20);
    return await categoriesCursor.toArray(); // Return categories
}

async function GetAnime() {
    const categoriesCursor = database.collection("jellyfin").find({
        type: 'anime'
    }).sort({name: 1}).limit(20).limit(20).skip(page * 20);
    return await categoriesCursor.toArray(); // Return categories
}

async function SearchAnime() {
    const categoriesCursor = database.collection("jellyfin").find({
        name:{$regex:L_SearchQuery,$options:'i'},
        type: "anime"
    }).sort({name: 1}).limit(20).skip(page * 20);
    return await categoriesCursor.toArray(); // Return categories
}

async function GetShows() {
    const categoriesCursor = database.collection("shows").find({

    }).sort({name: 1}).limit(20).skip(page * 20);

    return await categoriesCursor.toArray();
}

async function GetSeasons() {
    const categoriesCursor = database.collection("seasons").find({
        show_id: show_id
    }).sort({name: 1}).limit(20).skip(page * 20);

    return await categoriesCursor.toArray();
}

//async function GetSeason() {
//    const categoriesCursor = database.collection("seasons").find({
//    }).sort({name: 1}).limit(20).skip(page * 20);
//
//    return await categoriesCursor.toArray();
//}

void index();

