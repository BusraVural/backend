import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(
      'mongodb+srv://BusraVural:Busra123@cluster0.c7d64n8.mongodb.net/food-del?retryWrites=true&w=majority'
    );
    console.log("DB Connected");
  } catch (err) {
    console.log("DB Connection Error:", err.message);
  }
};

