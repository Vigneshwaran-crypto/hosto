import en from "dotenv";

import app from "./src/app.js";
import dbConnect from "./src/config/db.js";
import router from "./src/routes/routes.js";

en.config();
const PORT = process.env.PORT || 3000;
dbConnect();

app.use("/api", router);

app.listen(PORT, () => {
  console.log("Server running on PORT :", PORT);
});
