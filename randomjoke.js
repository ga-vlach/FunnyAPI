const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Joke = require('./jokeSchema');


function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

router.get('/', (req, res) => {
    Joke.find()
        .select('joke -_id')
        .exec()
        .then((docs => {
            const randJoke = getRandomInt(docs.length);
            
            res.status(200).json({
                message: docs[randJoke]
            });
        }))
        .catch(err => {
            res.status(500).json({
                error: err
            })
        });
});

module.exports = router;