const express = require('express');
const cookieparser = require("cookie-parser");
const authroutes = require("./routes/auth.route");
const foodroutes = require("./routes/food.route");
const foodPartnerroute = require("./routes/foodPartner.route");
const cors = require('cors');
const app = express();
app.use(express.json());
app.use(cookieparser());
app.use(cors({
  origin:"http://localhost:5173",
  credentials:true
}));


app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.use("/api/auth",authroutes)
app.use("/api/food",foodroutes)
app.use("/api/food-partner",foodPartnerroute)


module.exports = app;