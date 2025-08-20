import mysql from "mysql2/promise";

export const mockDatabase = [{ id: 1, email: "teste@email.com", senha: "123", nome: "Jõao" }];

const connection = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "123",
  database: "test",
});

export default connection;

// Exemplo de query
const [results] = await connection.query("SELECT * FROM tb_usuarios WHERE nome = ?", [mockDatabase[0].nome]);
