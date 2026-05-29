const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    department: {
        type: String,
        required: true,
        enum: [
            'IT',
            'HR',
            'Finance',
            'Marketing',
            'Sales',
            'Operations'
        ]
    },

    salary: {
        type: Number,
        required: true,
        min: 0
    },

    age: {
        type: Number,
        required: true,
        min: 18
    },

    city: {
        type: String,
        required: true,
        trim: true
    },

    joiningDate: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        enum: [
            'Active',
            'Inactive'
        ],
        default: 'Active'
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    'Employee',
    employeeSchema
);