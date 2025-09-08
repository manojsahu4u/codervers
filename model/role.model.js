const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const Role = new Schema({
    role_name: {
        type: String,
        enum : ['ORGANIZER' | 'CUSTOMER'],
        default: 'CUSTOMER'
    },
});

const RoleModel = mongoose.model('Role', Role);