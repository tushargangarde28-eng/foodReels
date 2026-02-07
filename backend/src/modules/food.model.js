
const mongoosh = require('mongoose');


const foodSchema = new mongoosh.Schema({
    name: {
        type:String,
        required : true,
    },
    video: {
        type:String,
        required : true,
    },
    description: {
        type:String
    },
    foodParter: {
        type:mongoosh.Schema.Types.ObjectId,
        ref:"foodparters"
    },
    likeCount: {
        type: Number,
        default: 0
    }


})

const foodmodel = mongoosh.model("food",foodSchema);

module.exports = foodmodel;

