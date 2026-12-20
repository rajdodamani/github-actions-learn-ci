const assert = require("node:assert/strict");
const test = require("node:test");

const app = require("../index");

test("GET / returns a greeting", async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());

  await new Promise((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });

  const address = server.address();
  const response = await fetch(`http://127.0.0.1:${address.port}/`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { message: "Hello, World!" });
});
