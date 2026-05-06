// import mongoose from "mongoose";

// const connectDB = async () => {
//     try {
//         mongoose.connection.on("connected", () => console.log("Database connected successfully"));
//         await mongoose.connect(`${process.env.MONGODB_URL}/Car_rental`)
//     } catch (error) {
//         console.log(error.message);
        
//     }
// }

// export default connectDB;

import mongoose from "mongoose";


export const dbConnection = () => {
    mongoose.connect("mongodb://localhost:27017", {
      dbName: "Car_rental",
    })
    .then(() => {
      console.log("Connected to database!");
    })
    .catch((err) => {
      console.log("Some error occured while connecting to database:", err);
    });
  }

export default dbConnection;


