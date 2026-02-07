require("dotenv").config();

const app = require('./src/app');
const Database = require('./src/database/db');

Database();


app.listen(3000 , () => {
  console.log('Server is running on port 3000');
});

