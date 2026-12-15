
const Address = require("../models/Address");
const mongoose = require("mongoose");


// Transaction Conflict Helper
const isTransactionConflict = (error) => {
    return (
        error.code === 11000 ||
        error.code === 112 ||
        error.codeName === "WriteConflict" ||
        error.hasErrorLabel?.("TransientTransactionError") === true
    );
};
// Add Customer Delivery Address



exports.createAddressController = async (req, res) => {
    try {
        // Validate request body
        if (
            !req.body ||
            typeof req.body !== "object" ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid request body",
            });
        }

        // Allowed address fields
        const allowedFields = [
            "label",
            "fullName",
            "phone",
            "division",
            "district",
            "upazila",
            "addressLine",
            "postalCode",
            "isDefault",
        ];

        // Reject unknown fields
        const invalidFields = Object.keys(req.body).filter(
            (field) => !allowedFields.includes(field)
        );

        if (invalidFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Unknown address fields are not allowed",
            });
        }

        const {
            label = "Home",
            fullName,
            phone,
            division,
            district,
            upazila,
            addressLine,
            postalCode = "",
            isDefault = false,
        } = req.body;

        // Validate required fields
        const requiredFields = {
            fullName,
            division,
            district,
            upazila,
            addressLine,
        };

        for (const [field, value] of Object.entries(requiredFields)) {
            if (typeof value !== "string" || !value.trim()) {
                return res.status(400).json({
                    success: false,
                    message: `${field} is required`,
                });
            }
        }

        // Validate field lengths
        if (
            fullName.trim().length > 60 ||
            addressLine.trim().length > 300
        ) {
            return res.status(400).json({
                success: false,
                message: "Name or address exceeds allowed length",
            });
        }

        // Validate address label
        if (
            typeof label !== "string" ||
            !["Home", "Office", "Other"].includes(label)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid address label",
            });
        }

        // Validate Bangladesh phone number
        if (
            typeof phone !== "string" ||
            !/^01[3-9]\d{8}$/.test(phone.trim())
        ) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid Bangladesh mobile number",
            });
        }

        // Validate optional fields
        if (
            typeof postalCode !== "string" ||
            typeof isDefault !== "boolean"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid postalCode or isDefault value",
            });
        }

        // Validate additional address field lengths
        if (
            fullName.trim().length < 2 ||
            division.trim().length > 60 ||
            district.trim().length > 60 ||
            upazila.trim().length > 60 ||
            postalCode.trim().length > 20
        ) {
            return res.status(400).json({
                success: false,
                message: "Address field exceeds allowed length or is too short",
            });
        }

        const customerId = req.customer._id;
        let createdAddress;

        // MongoDB Transaction
        await mongoose.connection.transaction(async (session) => {
            // Check existing addresses
            const existingCount = await Address.countDocuments({
                customer: customerId,
            }).session(session);

            // First address must be default
            const shouldBeDefault =
                existingCount === 0 || isDefault;

            // Remove previous default if necessary
            if (shouldBeDefault) {
                await Address.updateMany(
                    {
                        customer: customerId,
                        isDefault: true,
                    },
                    {
                        $set: { isDefault: false },
                    },
                    { session }
                );
            }

            // Create new address
            const addresses = await Address.create(
                [
                    {
                        customer: customerId,
                        label,
                        fullName: fullName.trim(),
                        phone: phone.trim(),
                        division: division.trim(),
                        district: district.trim(),
                        upazila: upazila.trim(),
                        addressLine: addressLine.trim(),
                        postalCode: postalCode.trim(),
                        isDefault: shouldBeDefault,
                    },
                ],
                { session }
            );

            createdAddress = addresses[0];
        });

        return res.status(201).json({
            success: true,
            message: "Delivery address added successfully",
            data: {
                address: createdAddress,
            },
        });
    } catch (error) {
        console.error("Create Address Error:", error);

        // Handle transaction and duplicate-key conflicts
        if (isTransactionConflict(error)) {
            return res.status(409).json({
                success: false,
                message: "Address operation conflict. Please retry.",
            });
        }

        // Handle validation errors
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Invalid address information",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};



// Get All Addresses of Logged-in Customer
exports.getCustomerAddressesController = async (req, res) => {
    try {
        const addresses = await Address.find({
            customer: req.customer._id,
        })
            .select("-__v")
            .sort({ isDefault: -1, createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Customer addresses fetched successfully",
            total: addresses.length,
            data: {
                addresses,
            },
        });
    } catch (error) {
        console.error("Get Customer Addresses Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


// Update Customer Delivery Address

exports.updateCustomerAddressController = async (req, res) => {
    try {
        const { addressId } = req.params;
        const customerId = req.customer._id;

        // Validate Address ID
        if (!mongoose.isValidObjectId(addressId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid address ID",
            });
        }

        // Validate request body
        const body = req.body;

        if (
            !body ||
            typeof body !== "object" ||
            Array.isArray(body)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid request body",
            });
        }

        const allowedFields = [
            "label",
            "fullName",
            "phone",
            "division",
            "district",
            "upazila",
            "addressLine",
            "postalCode",
        ];

        const updates = {};

        // Reject unknown fields and validate strings
        for (const field of Object.keys(body)) {
            if (!allowedFields.includes(field)) {
                return res.status(400).json({
                    success: false,
                    message: `Field ${field} cannot be updated`,
                });
            }

            if (typeof body[field] !== "string") {
                return res.status(400).json({
                    success: false,
                    message: `${field} must be a string`,
                });
            }

            updates[field] = body[field].trim();
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No fields provided for update",
            });
        }

        // Validate required fields
        const requiredFields = [
            "fullName",
            "phone",
            "division",
            "district",
            "upazila",
            "addressLine",
        ];

        for (const field of requiredFields) {
            if (field in updates && !updates[field]) {
                return res.status(400).json({
                    success: false,
                    message: `${field} cannot be empty`,
                });
            }
        }

        // Validate label
        if (
            "label" in updates &&
            !["Home", "Office", "Other"].includes(updates.label)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid address label",
            });
        }

        // Validate Bangladesh phone
        if (
            "phone" in updates &&
            !/^01[3-9]\d{8}$/.test(updates.phone)
        ) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid Bangladesh mobile number",
            });
        }

        // Validate name
        if (
            "fullName" in updates &&
            (
                updates.fullName.length < 2 ||
                updates.fullName.length > 60
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Full name must contain 2 to 60 characters",
            });
        }

        // Validate address line
        if (
            "addressLine" in updates &&
            updates.addressLine.length > 300
        ) {
            return res.status(400).json({
                success: false,
                message: "Address line exceeds 300 characters",
            });
        }

        // Validate location field lengths
        for (const field of ["division", "district", "upazila"]) {
            if (
                field in updates &&
                updates[field].length > 60
            ) {
                return res.status(400).json({
                    success: false,
                    message: `${field} exceeds 60 characters`,
                });
            }
        }

        // Validate postal code
        if (
            "postalCode" in updates &&
            updates.postalCode.length > 20
        ) {
            return res.status(400).json({
                success: false,
                message: "Postal code exceeds 20 characters",
            });
        }

        // Update only address owned by logged-in customer
        const address = await Address.findOneAndUpdate(
            {
                _id: addressId,
                customer: customerId,
            },
            { $set: updates },
            {
                new: true,
                runValidators: true,
                context: "query",
            }
        );

        if (!address) {
            return res.status(404).json({
                success: false,
                message: "Address not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Delivery address updated successfully",
            data: {
                address,
            },
        });
    } catch (error) {
        console.error("Update Address Error:", error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Invalid address information",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};


// Delete Customer Delivery Address
exports.deleteCustomerAddressController = async (req, res) => {
    try {
        const { addressId } = req.params;
        const customerId = req.customer._id;

        if (!mongoose.isValidObjectId(addressId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid address ID",
            });
        }

        await mongoose.connection.transaction(async (session) => {
            // Find address owned by logged-in customer
            const address = await Address.findOne({
                _id: addressId,
                customer: customerId,
            }).session(session);

            if (!address) {
                const error = new Error("Address not found");
                error.statusCode = 404;
                throw error;
            }

            // Delete address within transaction
            const deletedAddress = await Address.findOneAndDelete(
                {
                    _id: addressId,
                    customer: customerId,
                },
                { session }
            );

            if (!deletedAddress) {
                const error = new Error("Address not found");
                error.statusCode = 404;
                throw error;
            }

            // If default was deleted, select a replacement
            if (deletedAddress.isDefault) {
                await Address.findOneAndUpdate(
                    { customer: customerId },
                    { $set: { isDefault: true } },
                    {
                        sort: { createdAt: -1 },
                        new: true,
                        runValidators: true,
                        session,
                    }
                );
            }
        });

        return res.status(200).json({
            success: true,
            message: "Delivery address deleted successfully",
        });
    } catch (error) {
        console.error("Delete Address Error:", error);

        if (error.statusCode === 404) {
            return res.status(404).json({
                success: false,
                message: "Address not found",
            });
        }


        if (isTransactionConflict(error)) {
            return res.status(409).json({
                success: false,
                message: "Address operation conflict. Please retry.",
            });
        }


        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};



// Set Customer Default Delivery Address
exports.setDefaultAddressController = async (req, res) => {
    const { addressId } = req.params;
    const customerId = req.customer._id;

    if (!mongoose.isValidObjectId(addressId)) {
        return res.status(400).json({
            success: false,
            message: "Invalid address ID",
        });
    }

    try {
        let updatedAddress;

        await mongoose.connection.transaction(async (session) => {
            // Verify that this address belongs to the customer
            const address = await Address.findOne({
                _id: addressId,
                customer: customerId,
            }).session(session);

            if (!address) {
                const error = new Error("Address not found");
                error.statusCode = 404;
                throw error;
            }

            // No change needed if already default
            if (address.isDefault) {
                updatedAddress = address;
                return;
            }

            // Remove previous default address
            await Address.updateMany(
                {
                    customer: customerId,
                    isDefault: true,
                },
                {
                    $set: { isDefault: false },
                },
                { session }
            );

            // Set the selected address as default
            updatedAddress = await Address.findOneAndUpdate(
                {
                    _id: addressId,
                    customer: customerId,
                },
                {
                    $set: { isDefault: true },
                },
                {
                    new: true,
                    runValidators: true,
                    session,
                }
            );
        });

        return res.status(200).json({
            success: true,
            message: "Default address updated successfully",
            data: {
                address: updatedAddress,
            },
        });
    } catch (error) {
        console.error("Set Default Address Error:", error);

        if (error.statusCode === 404) {
            return res.status(404).json({
                success: false,
                message: "Address not found",
            });
        }


        if (isTransactionConflict(error)) {
            return res.status(409).json({
                success: false,
                message: "Address operation conflict. Please retry.",
            });
        }


        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

