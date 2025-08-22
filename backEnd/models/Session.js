import mongoose from 'mongoose';

const sessionSchema = new mongoose.Schema({
    user_id: String,
    jwt: String
});

const Session = mongoose.model('Session', sessionSchema);
export default Session;
