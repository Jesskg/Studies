var express = require('express');
var mysql2 = require('mysql2');
var bodyParser = require('body-parser');
var app = express();

var connection = mysql2.createConnection ({
    host: 'localhost',
    user: 'root',
    password: 'Jezz@Mysql.01',
    database: 'join_us',
});

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname + '/public'));

///////////////////////


// create different routes

app.get("/", function (req, resp){
    //find count of users in the join_us table
    var q = "SELECT COUNT(*) AS count FROM users";
    connection.query(q, function (error, results){
        if (error) throw error;
        var count = results[0].count;
        resp.render("home", {count: count});
    })
   
});

var team= "I support Tottenham Hotspur FC";

app.get("/team", function (req,resp) {
    resp.send (team);
});


app.get("/random_num", function (req,resp){
    var num = Math.floor(Math.random() * 10 ) + 100;
    resp.send("Your lucky number is " + num)
})


// to start server

app.listen(8080, function (){
    console.log('Server is running on port 8080');  
});

// to send data to node and store in database

app.post("/register", function (req,resp){
    var person = req.body.email;
    var q = "INSERT INTO users (email) VALUES (?)";
    connection.query(q, [person], function (error, results){
        if (error) throw error;
        resp.redirect("/");
    });
});