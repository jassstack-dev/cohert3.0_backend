
import mongoose from 'mongoose';

const addressSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true
    },

    fullName: {
        type: String,
        required: true,
        trim: true
    },

    phone: {
        type: String,
        required: true
    },

    addressLine1: {
        type: String,
        required: true,
        trim: true
    },

    addressLine2: {
        type: String,
        default: ""
    },

    city: {
        type: String,
        required: true,
        trim: true
    },

    state: {
        type: String,
        required: true,
        trim: true
    },

    pincode: {
        type: String,
        required: true
    },

    addressType: {
        type: String,
        enum: ["home", "office", "other"],
        required: true
    },

    isDefault: {
        type: Boolean,
        default: false
    }

}, { timestamps: true });

const addressModel = mongoose.model('address', addressSchema);

export default addressModel;
