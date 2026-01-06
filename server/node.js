const express = require("express");
const cors = require("cors");
const mysql = require('mysql');
const app = express();
app.use(cors());
app.use(express.json());

//sql connection 
var connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "markdown_editor" 
});

connection.connect((err) => {
    if(err){
        console.log('there is an error ', err);
        throw err;
    }else{
        console.log('Connected successfully..')
    }
});







const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
