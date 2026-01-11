const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');

const sphereSchema = new mongoose.Schema({ 
  name: String 
});

sphereSchema.methods.show = function () {
  console.log(`${this.name} — в магазине прямо сейчас!`);
};

const Sphere = mongoose.model('Balls', sphereSchema);

const tennis = new Sphere({ name: 'Tennis Ball' });
tennis.save().then(() => {
  console.log('Мяч сохранён!');
  tennis.show();  
});