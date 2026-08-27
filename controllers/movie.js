const Movie = require('../models/Movie');
const { errorHandler } = require('../auth');


module.exports.addMovie = (req, res) => {

    let newMovie = new Movie({
        title: req.body.title,
        director: req.body.director,
        year: req.body.year,
        description: req.body.description,
        genre: req.body.genre
    });

    return newMovie.save()
        .then(result => res.status(201).send(result))
        .catch(error => errorHandler(error, req, res));
};


module.exports.getMovies = (req, res) => {

    return Movie.find({})
        .then(movies => res.status(200).send({ movies }))
        .catch(error => errorHandler(error, req, res));
};


module.exports.getMovie = (req, res) => {

    return Movie.findById(req.params.movieId)
        .then(movie => {
            if (!movie) {
                return res.status(404).send({ message: 'Movie not found' });
            }
            return res.status(200).send(movie);
        })
        .catch(error => errorHandler(error, req, res));
};


module.exports.updateMovie = (req, res) => {

    return Movie.findById(req.params.movieId)
        .then(movie => {

            if (!movie) {
                return res.status(404).send({ message: 'Movie not found' });
            }

            movie.title = req.body.title || movie.title;
            movie.director = req.body.director || movie.director;
            movie.year = req.body.year || movie.year;
            movie.description = req.body.description || movie.description;
            movie.genre = req.body.genre || movie.genre;

            return movie.save()
                .then(updatedMovie => res.status(200).send({
                    message: 'Movie updated successfully',
                    updatedMovie
                }))
                .catch(error => errorHandler(error, req, res));
        })
        .catch(error => errorHandler(error, req, res));
};


module.exports.deleteMovie = (req, res) => {

    return Movie.findById(req.params.movieId)
        .then(movie => {

            if (!movie) {
                return res.status(404).send({ message: 'Movie not found' });
            }

            return Movie.findByIdAndDelete(req.params.movieId)
                .then(() => res.status(200).send({ message: 'Movie deleted successfully' }))
                .catch(error => errorHandler(error, req, res));
        })
        .catch(error => errorHandler(error, req, res));
};


module.exports.addComment = (req, res) => {

    return Movie.findById(req.params.movieId)
        .then(movie => {

            if (!movie) {
                return res.status(404).send({ message: 'Movie not found' });
            }

            movie.comments.push({
                userId: req.user.id, // taken from the verified token, never trust a client-supplied id
                comment: req.body.comment
            });

            return movie.save()
                .then(updatedMovie => res.status(200).send({
                    message: 'comment added successfully',
                    updatedMovie
                }))
                .catch(error => errorHandler(error, req, res));
        })
        .catch(error => errorHandler(error, req, res));
};


module.exports.getComments = (req, res) => {

    return Movie.findById(req.params.movieId)
        .then(movie => {
            if (!movie) {
                return res.status(404).send({ message: 'Movie not found' });
            }
            return res.status(200).send({ comments: movie.comments });
        })
        .catch(error => errorHandler(error, req, res));
};
