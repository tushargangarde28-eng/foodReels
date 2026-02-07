const mongoose = require('mongoose'); 

function Database() {
    mongoose.set('strictQuery', true); 

    mongoose.connect(process.env.MONGODB_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    })
    .then(() => {
        console.log('Database connected successfully');
    })
    .catch((err) => {
        console.error('Database connection error:', err);
    });
}

module.exports = Database;
