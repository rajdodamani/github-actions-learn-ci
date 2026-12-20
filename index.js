const express = require("express");

const app = express();

app.get("/", (request, response) => {
  response.json({ message: "Hello, World!" });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

module.exports = app;
