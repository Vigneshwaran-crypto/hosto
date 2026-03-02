import mongoose from "mongoose";

const dbConnect = async () => {
  try {
    console.log("DB URI : ", process.env.MONGO_URI);
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("MONGO CONNECTION STATUS : ", conn.connection.host);
  } catch (err) {
    console.log("Error in db connection : ", err);
    process.exit(1);
  }
};

export default dbConnect;
