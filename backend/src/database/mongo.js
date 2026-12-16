import { MongoClient } from 'mongodb';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);

export const mongo = {
    async connect({ mongoconectionstring, mongodbname }) {
        const client = new MongoClient(mongoconectionstring);
        await client.connect();
        const db = client.db(mongodbname);

        this.client = client;
        this.db = db;

        return 'Conectado ao banco de dados';
    }
};
