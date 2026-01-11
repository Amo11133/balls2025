const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');


const sphere = mongoose.model('Balls', { name: String });

const tennis = new sphere({ name: 'tennis' });

tennis.save().then(() => console.log('Мяч сохранён!)'));
