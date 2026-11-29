
// import dotenv from "dotenv";
// import mongoose from "mongoose";

// dotenv.config();

// const testDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGODB_URI);

//     const db = mongoose.connection.db;

//     const result = await db.collection("connection_tests").insertOne({
//       message: "Manddi database is working!",
//       createdAt: new Date()
//     });

//     console.log("Document inserted:", result.insertedId);
//     console.log("Database:", db.databaseName);

//   } catch (error) {
//     console.error("Error:", error.message);
//   } finally {
//     await mongoose.disconnect();
//   }
// };

// testDB();
