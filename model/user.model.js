const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;
const roles = require('./role.model')


const User = new Schema({
  name: { type: String, required : true },
  email: { type: String, required : true },
  password: { type: String, required : true },
  usersRoles: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'roles',
    required: true
}
});

const UserModel = mongoose.model('User', User);
module.exports = UserModel;