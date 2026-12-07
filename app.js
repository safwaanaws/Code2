const _ = require("lodash");
const express = require("express");

const app = express();
const merged = _.merge({}, { a: 1 }, { b: 2 });

app.get("/", function (req, res) {
  res.send("sca-e2e-vulnerable-repo ok " + JSON.stringify(merged));
});

app.listen(3000, function () {
  console.log("listening on 3000");
});
