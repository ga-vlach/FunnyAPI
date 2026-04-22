const express = require('express');
const router = express.Router();
const Joke = require('./jokeSchema');
const mongoose = require('mongoose');


router.get('/', (req, res) => {

    Joke.find()
        .exec()
        .then(doc => {
            res.status(200).json({
                message: doc
            });
        })
        .catch(err => {
            res.status(500).json({
                error: err
            });
        });

});

router.post('/', (req, res) => {
    const joke = new Joke({
        _id: new mongoose.Types.ObjectId(),
        joke: req.body.joke
    });
    joke
    .save()
    .then(result => {
        res.status(201).json({
            message: "Joke posted",
            postedJoke: result
        })
    })
    .catch();
});

router.delete('/:jokeId', (req, res) => {
    const id = req.params.jokeId;

    Joke.deleteOne({ _id: id })
        .exec()
        .then(doc => {
            res.status(200).json({
                message: "Deleted joke",
                deletedJoke: doc
            });
        })
        .catch(err => {
            res.status(500).json({
                error: err
            });
        });
});

router.patch('/:jokeId', (req, res) => {
    const id = req.params.jokeId;
    const updateJoke = {};

    for (const ops of req.body) {
        updateJoke[ops.newJoke] = ops.value;
    }
    
    Joke.updateOne({ _id: id }, { $set: updateJoke })
        .exec()
        .then(doc => {
            res.status(200).json({
                message: "Joke updated"
            })
        })
        .catch(err => {
            res.status(500).json({
                error: err
            });
        });

});

module.exports = router;