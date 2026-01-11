var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница футбольного */
router.get('/football', function(req, res, next) {
    res.render('ball', {
        title: "Football Ball",
        picture: "images/football.jpg",
        desc: "Футбольный мяч используется для игры ногами, имеет сферическую форму, прочную оболочку, обеспечивает контроль, точность ударов и динамику матча профессионального уровня."
    });
});
/* Страница баскетбольного */
router.get('/basketball', function(req, res, next) {
    res.render('ball', {
        title: "Basketball Ball",
        picture: "images/basketball.jpg",
        desc: "Баскетбольный мяч предназначен для игры руками, отличается рифленой поверхностью, хорошим сцеплением, упругостью, точным отскоком и контролем во время активных матчей."
    });
});
/* Страница теннисного */
router.get('/tennis', function(req, res, next) {
    res.render('ball', {
        title: "Tennis Ball",
        picture: "images/tennis.jpg",
        desc: "Теннисный мяч легкий, покрыт ворсом, используется ракетками, обеспечивает скорость полета, вращение, отскок и точность ударов на корте во время игры."
    });
});

module.exports = router;
