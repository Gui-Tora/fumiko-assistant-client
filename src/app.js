const express = require("express");
const path = require('path');
const morgan = require('morgan');
const socketIO = require('socket.io');

// intializations
const app = express();

//setting
app.set('port', process.env.PORT || 3000 );
app.set('views', path.join(__dirname,'views'));
app.set('appName','fumiko');
app.set('view engine', 'ejs');

//middleware
app.use(morgan('dev'));
app.use( express.static(path.join(__dirname, '/public')));
app.use( express.static(path.join(__dirname, '/public/styles')));

app.get('/',(req, res)=>{
    res.render('index.ejs')
})

const server = app.listen( app.get('port'),()=>console.log( app.get('appName'),'te ve en', app.get('port')) );

// WebSockets
const io = socketIO(server);
require('./sockets')(io);
