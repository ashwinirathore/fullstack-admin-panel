
const mongoose = require("mongoose");
module.exports = mongoose.model("Client", new mongoose.Schema({
  name: String,
  description: String,
  designation: String,
  image: String
}));
