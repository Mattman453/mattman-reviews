import { db } from "../../hooks.server";

const collection = db.collection('reviews');

export async function getAllReviews() {
    const projectFields = { _id: 1, game: 1, link: 1, image: 1 };
    const reviews = await collection.find({}).sort({ _id: 1 }).project(projectFields);
    return reviews;
}

export async function getSpecificReview(link: string) {
    const projectFields = { _id: 0, game: 1, image: 1, content: 1 };
    const review = await collection.findOne({ link: link }, { projection: projectFields});
    return review;
}

export async function createReview(game: string, content: string) {
    const review = {
        game: game,
        link: game.replaceAll(' ', '_'),
        content: content,
    }
    const result = await collection.insertOne(review);
}
