// require("dotenv").config();
import express from "express";
import "dotenv/config";
import cors from "cors"
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js"

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(cors());

app.use("/api", chatRoutes);

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MongoDbURI);
    console.log("connected to database");
 
  }
  catch (err) {
  console.log(" MongoDB CONNECTION ERROR:");
    console.log(err.message);
  }
}

app.listen(PORT, () => {
  console.log(`App is listening on port ${PORT}`);
  connectDb();
})



// app.post("/test", async (req, res) => {
//   const options = {
//      method : "POST",
//      headers: {
//      "Content-Type": "application/json",
//   },
// body: JSON.stringify({
//   contents: [
//     {
//       parts: [
//         {
//           text: req.body.message
//         }
//       ]
//     }
//   ]})
// }
//   try{
//   const response = await fetch( `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.API_KEY}`, options)
//   const data = await response.json();
//   console.log(req.body.message);
//   res.send(data);
//   }catch(err){
//     console.log(err);
//   }
// })



