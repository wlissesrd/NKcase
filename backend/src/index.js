import express from "express";
import cors from "cors";
import { mongo } from './database/mongo.js'
import { config } from 'dotenv';
import authRouter from './auth/auth.js'
import usersRouter from './routes/users.js'

config();

async function main() {
    const hostname = "localhost";
    const port = 3000;

    const app = express();
    await mongo.connect({
        mongoconectionstring: process.env.mongo_cs,
        mongodbname: process.env.mongo_dbname
    });

    app.use(express.json());
    app.use(cors());

    app.get("/", (req, res) => {
        res.send({
            success: true,
            statuscode: 200,
            body: "Bem-vindo ao nkcase!"
        });
    });

    app.use('/auth', authRouter)
app.use('/users', usersRouter)    
    app.listen(port, hostname, () => {
        console.log(`Servidor rodando em http://${hostname}:${port}`);
    });
}

main().catch((error) => {
    console.error('Erro ao iniciar servidor:', error);
    process.exit(1);
});
