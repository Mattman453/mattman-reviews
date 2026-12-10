import { getSpecificReview } from '#lib/models/review.js';

export const load = async ({ params }) => {
    let review = await getSpecificReview(params.game);
    return {
        review: review,
    };
};
