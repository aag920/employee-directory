import express from "express";

const app = express();

export default app;

import employees from "#db/employees";

app.route("/").get((req, res) => {
  res.send("Hello employees!");
});

app.route("/employees").get((req, res) => {
  res.send(employees);
});

app.route("/employees/random").get((req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

app.route("/employees/:index").get((req, res) => {
  const { index } = req.params;
  const name = employees[index];
  if (!name)
    return res.status(404).send("That employee is not in the directory");
  res.send(name);
});
