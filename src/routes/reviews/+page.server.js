import { getAllReviews } from '#lib/models/review.ts'

export const load = async ({ params }) => {
    const cursor = await getAllReviews();
    let reviews = [];
    let i = 0;
    while ((await cursor.hasNext())) {
        reviews.push(await cursor.next());
        reviews[i]._id = reviews[i]._id.toString();
        i++;
    }

    return {
        reviews: reviews,
    };
}
