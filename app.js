const express = require('express')
const app = express();
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
dotenv.config();
require("./utils/database"); // Connecting mongoose here
const user = require('./router/user')

const cors = require('cors');
app.use(cors({ origin: '*' }));

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

//Routes
app.use('/',user)
app.use('/user',user)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is listening on ${PORT}.....`);
});