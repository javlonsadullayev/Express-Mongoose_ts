import * as dotenv from "dotenv";
dotenv.config();


import app from "./app";
import { connectDB } from "./config/db";

connectDB();
const PORT=process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server running on http://localhost ${PORT}`);
});



// POST http://localhost:3000/users/send-otp
// {
//   "phone": "998901234567"
// }

// POST http://localhost:3000/users/verify-otp
// {
//   "phone": "998901234567",
//   "otp": "123456"
// }

