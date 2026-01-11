const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');


var Balls = require('./models/ball.js').Balls



var balls = new Balls({
   title: "Tennis Ball",
   nick: "tennis",

})
balls.save();
