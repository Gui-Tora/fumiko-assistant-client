import mongoose from 'mongoose'

const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/node-login';

mongoose.connect(mongoUri, { useUnifiedTopology: true, useNewUrlParser: true })
    .then(db => console.log('base de datos conectada'))
    .catch(err => console.error(err))