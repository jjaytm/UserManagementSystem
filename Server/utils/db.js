import mysql from 'mysql'

const con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "1234",
    database: "user_management" // matched the SQL
})

con.connect(function(err) {
    if(err) {
        console.log("Connection error")
        console.log(err)
    } else {
        console.log("Connected")
    }
})

export default con;