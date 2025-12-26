const express = require(express);
const cors = require(cors);
const path = require(path);
const fs = require(fs);

const app = express();
app.use(cors());
app.use(express.json());

 version check
app.get(version, (req, res) = {
    const data = fs.readFileSync(version.json, utf8);
    res.json(JSON.parse(data));
});

 update download
app.get(download, (req, res) = {
    res.download(path.join(__dirname, HoneyBill_1.0.1.zip));
});

 error reporting
app.post(error, (req, res) = {
    console.log(APP ERROR, req.body);
    res.send({ status ok });
});

const PORT = process.env.PORT  3000;
app.listen(PORT, () = console.log(Server running));
