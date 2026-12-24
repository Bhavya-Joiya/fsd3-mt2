const mongoose = require('mongoose');
// dbName makes sure records go to CampusEventDB whatever the URI says
module.exports = () => mongoose.connect(process.env.MONGO_URI, { dbName: 'CampusEventDB' });
