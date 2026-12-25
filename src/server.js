require("dotenv").config();

const app = require("./app");
const connectToDB = require("./config/db");
const PORT = 2000;
connectToDB();
app.listen(PORT, () => {
  console.log(`Server is working on http://localhost:${PORT}`);
});
