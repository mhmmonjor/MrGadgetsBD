
require("dotenv").config();

const app = require("./app");
const { dbConfig } = require("./config/db");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await dbConfig();

    app.listen(PORT, () => {
      console.log(`MRGadgetsBD Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server Startup Failed:", error.message);
    process.exit(1);
  }
};

startServer();
