
const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema(
    {
        customer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Customer",
            required: true,
            index: true,
        },

        label: {
            type: String,
            enum: ["Home", "Office", "Other"],
            default: "Home",
        },

        fullName: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 60,
        },

        phone: {
            type: String,
            required: true,
            trim: true,
            match: /^01[3-9]\d{8}$/,
        },

        division: {
            type: String,
            required: true,
            trim: true,
            maxlength: 60,
        },

        district: {
            type: String,
            required: true,
            trim: true,
            maxlength: 60,
        },

        upazila: {
            type: String,
            required: true,
            trim: true,
            maxlength: 60,
        },

        addressLine: {
            type: String,
            required: true,
            trim: true,
            maxlength: 300,
        },

        postalCode: {
            type: String,
            trim: true,
            default: "",
            maxlength: 20,
        },

        isDefault: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

// Optimize address listing
addressSchema.index({
    customer: 1,
    createdAt: -1,
});

// Allow only one default address per customer
addressSchema.index(
    { customer: 1 },
    {
        unique: true,
        partialFilterExpression: {
            isDefault: true,
        },
        name: "unique_default_address_per_customer",
    }
);

module.exports = mongoose.model("Address", addressSchema);
