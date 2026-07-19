const express = require("express");
const noteModel = require("./models/note.model");

const app = express();
app.use(express.json());

app.post("/notes", async (req, res) => {
  const data = req.body;
  await noteModel.create({
    title: data.title,
    description: data.description,
  });
  res.status(201).json({
    message: "Note created",
  });
});

app.get("/notes", async (req, res) => {
  const notes = await noteModel.find();
  // const notes = await noteModel.findOne({
  //     title: "test_title_1"
  // })
  //find-[],findOne-null
  res.status(200).json({
    message: "Notes fetched successfully",
    notes: notes,
  });
});

app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;

  await noteModel.findOneAndDelete({
    _id: id,
  });

  res.status(200).json({
    message: "Deleted",
  });
});

app.patch("/notes/:id", async (req, res) => {
  const id = req.params.id;

  const { title, description } = req.body;

  await noteModel.findOneAndUpdate(
    { _id: id },
    {
      title: title,
      description: description,
    },
  );

  res.status(200).json({
    message: "Notes updaated successfully",
  });
});

module.exports = app;
