import mongoose from 'mongoose'

mongoose.connect('mongodb://localhost:27017/node-login', { useUnifiedTopology: true, useNewUrlParser: true })
    .then(db => console.log('base de datos conectada'))
    .catch(err => console.error(err))