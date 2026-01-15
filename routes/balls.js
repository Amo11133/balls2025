var express = require('express');
var router = express.Router();
var Balls = require('../models/ball').Balls;
var checkAuth = require("../middlewares/checkAuth.js");

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с balls');
});
/* Страница мячей */
router.get("/:nick", checkAuth, async function(req, res, next) {

   var balls = await Balls.find({nick: req.params.nick});
   console.log(balls)
   if(!balls.length) return next(new Error("Нет такого мяча в нашем магазине"))
       var ball = balls[0];
       res.render('ball', {
           title: ball.title,
           picture: ball.avatar,
           desc: ball.desc
       })
});
module.exports = router;
