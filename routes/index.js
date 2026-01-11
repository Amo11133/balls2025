var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница Футбольного*/
router.get('/football', function(req, res, next) {
    res.send("<h1>Страница футбольного мяча</h1>")
});
/* Страница Баскетбольного */
router.get('/basketball', function(req, res, next) {
    res.send("<h1>Страница баскетбольного мяча</h1>")
});

/* Страница Теннисного */
router.get('/tennis', function(req, res, next) {
    res.send("<h1>Страница теннисного мяча</h1>")
});
module.exports = router;