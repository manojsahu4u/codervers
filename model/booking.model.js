const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;
const event = require('./event.model')


const Booking = new Schema({
    qty: { type: Number, required : true },
   
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'event',
      required: true
  }
  });
const BookingModel = mongoose.model('Booking', Booking);
module.exports = BookingModel;