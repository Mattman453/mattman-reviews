import { db } from "../../hooks.server";

const collection = db.collection('rooms');
const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

export async function getRooms() {
    const rooms = await collection.find({}).sort({ _id: 1 });
    return rooms;
}

export async function getSpecificRoom(id: string) {
    const room = await collection.findOne({ room_id: id });
    return room;
}

export async function createRoom(name: string) {
    let room_id = '';
    for (let i = 0; i < 6; i++) room_id += characters.charAt(Math.floor(Math.random() * characters.length));
    const room = {
        name: name,
        room_id: room_id,
    }
    let result: any = await collection.insertOne(room);
    result = await collection.findOne(room);
    return result;
}

export async function deleteRoom(id: string) {
    const room = { room_id: id };
    const result = await collection.deleteOne(room);
}
