import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
    title: String,
    plot: String,
    genres: [String],
    runtime: Number,
    cast: [String],
    poster: String,
    year: Number,
    imdb: {
        rating: Number,
        votes: Number,
        id: Number
    }
});

const Movie = mongoose.model('Movie', movieSchema);
export default Movie;
