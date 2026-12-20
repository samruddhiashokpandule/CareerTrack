const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected successfully!");
  } catch (error) {
  console.error("MongoDB connection failed:", error.message);

  if (error.reason && error.reason.servers) {
    error.reason.servers.forEach((server, address) => {
      console.log("\nServer:", address);
      console.log("Error:", server.error?.message || "No detailed error available");
    });
  }

  process.exit(1);
}
};

module.exports = connectDB;