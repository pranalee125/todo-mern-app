const dotenv = require('dotenv');
const mongoose = require('mongoose');
const app = require("./app");

dotenv.config({path: "./config.env"});

// Check if Atlas connection string exists
if (process.env.DATABASE) {
  const DB = process.env.DATABASE.replace(
    "<PASSWORD>",
    process.env.DATABASE_PASSWORD
  );

  mongoose
    .connect(DB)
    .then(() => {
      console.log("✅ MongoDB Atlas Connected Successfully");
      
      const PORT = process.env.PORT || 3000;
      app.listen(PORT, () => {
        console.log(`✅ Server running on port ${PORT}`);
        console.log(`📝 API: http://localhost:${PORT}/api/v1/todos`);
      });
    })
    .catch((err) => {
      console.log("❌ Atlas connection failed, switching to local...");
      // Fallback to local MongoDB
      mongoose.connect("mongodb://127.0.0.1:27017/todoapp")
        .then(() => {
          console.log("✅ Local MongoDB Connected");
          const PORT = process.env.PORT || 3000;
          app.listen(PORT, () => {
            console.log(`✅ Server running on port ${PORT}`);
          });
        })
        .catch((err) => {
          console.log("❌ Local DB connection error:", err.message);
          process.exit(1);
        });
    });
} else {
  // Use local MongoDB if no Atlas config
  mongoose.connect("mongodb://127.0.0.1:27017/todoapp")
    .then(() => {
      console.log("✅ Local MongoDB Connected");
      const PORT = process.env.PORT || 3000;
      app.listen(PORT, () => {
        console.log(`✅ Server running on port ${PORT}`);
      });
    })
    .catch((err) => {
      console.log("❌ DB connection error:", err.message);
      process.exit(1);
    });
}