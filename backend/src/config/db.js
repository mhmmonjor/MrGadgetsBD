
const mongoose = require("mongoose");
const dns = require("dns");

// DNS Configuration
dns.setServers(["8.8.8.8", "8.8.4.4"]);

// Database Connection
exports.dbConfig = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MRGadgetsBD Database Connected Successfully");
  } catch (error) {
    console.error("Database Connection Failed:", error.message);
    throw error;
  }
};
