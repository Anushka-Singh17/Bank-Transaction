const app = require("./src/app");

app.listen(PORT , ()=> {
    console.log(`Server is working on http://localhost:${PORT}`);
})