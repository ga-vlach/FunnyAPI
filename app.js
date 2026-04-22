const express = require('express');
const app = express();
const funny = require('./jokes');
const randomfunny = require('./randomjoke');
const mongoose = require('mongoose');
const { loadEnvFile } = require('node:process');
loadEnvFile();


mongoose.connect(process.env.MONGO_ATLAS_CONN)

app.use (express.json());
app.use(express.urlencoded({ extended: false }));

// app.use((req, res, next) => {
//     res.header('Access-Control-Allow-Origin', '*');
//     res.header('Access-Control-Allow-Headers', '*');
//     if (req.method === "OPTIONS") {
//         res.header('Access-Control-Allow-Methods', 'GET');
//         return res.status(200).json({});
//     }
//     next();
// });

app.use('/jokes', funny);
app.use('/randomjoke', randomfunny);


module.exports = app;