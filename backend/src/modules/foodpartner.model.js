const mongoosh = require('mongoose');

const FoodPartnerSchema = new mongoosh.Schema({
    business_name: {
        type: String,
        required: true
    },
    contact_person_name: {
        type: String,
        required: true
    },
    phone_number: {
        type: String,
        required: true
    },
    address: {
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
})

const FoodPartnermodel = mongoosh.model("foodparter",FoodPartnerSchema);

module.exports = FoodPartnermodel;