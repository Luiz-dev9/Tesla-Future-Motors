import mysql from "mysql2";
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Kssantana@11", //sua senha do MYSQL
    database: "db_tesla" // nome do seu banco de dados
})

connection.connect((err) => {
    if(err){
        console.error("Erro ao conectar ao banco de dados:", err);
    } else {
        console.log("Conectado ao banco de dados MySQL");
    }
})

export default connection;
