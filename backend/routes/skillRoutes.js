const express = require("express");
const router = express.Router();
const Skill = require("../models/Skill");

router.get("/", async (req, res) => {
  try {
    const skills = await Skill.find();
    res.json(skills);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

router.post("/", async (req, res) => {
  try {
    const skill = new Skill(req.body);
    const savedSkill = await skill.save();

    res.status(201).json(savedSkill);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);

    if (!skill) {
      return res.status(404).json({
        message: "Skill not found"
      });
    }

    res.json(skill);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updatedSkill = await Skill.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedSkill) {
      return res.status(404).json({
        message: "Skill not found"
      });
    }

    res.json(updatedSkill);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedSkill = await Skill.findByIdAndDelete(
      req.params.id
    );

    if (!deletedSkill) {
      return res.status(404).json({
        message: "Skill not found"
      });
    }

    res.json({
      message: "Skill deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;