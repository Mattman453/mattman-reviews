import { createRoom } from '#lib/models/room.js';

export const load = async ({ params }) => {
    
}

export const actions = {
    createRoom: async ({request}) => {
        const data = await request.formData();
        const room_name = data.get('name');
        let room = await createRoom(room_name);
        console.log(room);
        return { success: true, data: room };
    }
}
