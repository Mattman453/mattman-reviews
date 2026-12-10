import { connect, getDB } from "#lib/db.js";

connect()
    .then(() => {
        console.log('MongoDB Started');
    })
    .catch((e) => {
        console.log('MongoDB failed to start');
        console.error(e);
    });

export let db = getDB();
