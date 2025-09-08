const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;
const roles = require('./role.model')


const Event = new Schema({
  eventName: { type: String, required : true },
  city: { type: String, required : true },
  tags: { type: Array, },
  date: { type: Date, required: true},
  eventStatus: {type: Boolean}
});

const EventModel = mongoose.model('Event', Event);
module.exports = EventModel;