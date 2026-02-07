const mongoosh = require('mongoose');

const userSchema = new mongoosh.Schema({
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
},
{
    timestamps: true
}
);

const userModel = mongoosh.model('User', userSchema);

module.exports = userModel;
