import mongoose from 'mongoose';

const theaterSchema = new mongoose.Schema({
    theaterId: Number,
    location: {
        address: {
            street1: String,
            city: String,
            state: String,
            zipcode: String
        },
        geo: {
            type: { type: String, default: 'Point' },
            coordinates: [Number]
        }
    }
});

const Theater = mongoose.model('Theater', theaterSchema);
export default Theater;
