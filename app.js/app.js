var {faker} = require('@faker-js/faker');

var mysql = require('mysql2');

var connection = mysql.createConnection ({
    host: 'localhost',
    user: 'root',
    password: 'Jezz@Mysql.01',
    database: 'join_us',
});
// console.log(faker.internet.email());

// console.log(faker.date.past());


// console.log(faker.address.country());
// console.log(faker.address.streetAddress());
// console.log(faker.address.zipCode());

// function generateAddress() {
//     console.log(faker.location.streetAddress());
//     console.log(faker.location.city());
//     console.log(faker.location.state());
//     console.log(faker.location.country());
// };

// generateAddress();

// SELECTING DATA 

// var q = 'SELECT COUNT(*) AS total FROM users';

// connection.query(q, function (error,results, fields){
//     if (error) throw error;
//     console.log(results);
// })
 
// connection.end();

// INSERTING DATA

// var person = {email: faker.internet.email()};

// connection.query('INSERT INTO users SET ?', person, function (error, results, fields){
//     if (error) throw error;
//     console.log(results);
// });

// connection.end();

// INSERTING MULTIPLE RECORDS

// var data = [];

// for (var i = 0; i < 500 ; i++) {
//     data.push ([
//         faker.internet.email(),
//         faker.date.past()
//     ])
// }

var q = 'INSERT INTO users (email, created_at) VALUES ?';

connection.query(q, [data], function (error,result,fields){
    if (error) throw error;
    console.log(result)
});

connection.end();
 