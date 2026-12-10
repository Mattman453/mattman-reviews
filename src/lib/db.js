import { MONGODB_URI } from '$app/env/private';
import { MongoClient } from 'mongodb';

let client = new MongoClient(MONGODB_URI);

export async function connect() {
    await client.connect();
}

export function getDB() {
    return client.db('mattman-trivia');
}
