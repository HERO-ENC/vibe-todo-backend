const express = require("express");
const router = express.Router();
const Todo = require("../models/Todo");

router.get("/", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json(todos);
  } catch (err) {
    res.status(500).json({ message: "할 일 조회 실패", error: err.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { title } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "할 일 내용(title)을 입력해주세요." });
    }

    const todo = await Todo.create({ title });
    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ message: "할 일 생성 실패", error: err.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (completed !== undefined) updateData.completed = completed;

    const todo = await Todo.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!todo) {
      return res.status(404).json({ message: "해당 할 일을 찾을 수 없습니다." });
    }

    res.status(200).json(todo);
  } catch (err) {
    res.status(500).json({ message: "할 일 수정 실패", error: err.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findByIdAndDelete(id);

    if (!todo) {
      return res.status(404).json({ message: "해당 할 일을 찾을 수 없습니다." });
    }

    res.status(200).json({ message: "할 일이 삭제되었습니다.", todo });
  } catch (err) {
    res.status(500).json({ message: "할 일 삭제 실패", error: err.message });
  }
});

module.exports = router;
