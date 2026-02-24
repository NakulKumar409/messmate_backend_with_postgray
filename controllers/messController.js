const Mess = require("../models/Mess");

// GET ALL
exports.getAllMesses = async (req, res) => {
  try {
    const messes = await Mess.findAll();
    res.status(200).json(messes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET BY ID
exports.getMessById = async (req, res) => {
  try {
    const mess = await Mess.findByPk(req.params.id);

    if (!mess) {
      return res.status(404).json({ message: "Mess not found" });
    }

    res.status(200).json(mess);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// CREATE
exports.createMess = async (req, res) => {
  try {
    const mess = await Mess.create(req.body);
    res.status(201).json(mess);
  } catch (error) {
    res
      .status(400)
      .json({ message: error.errors?.[0]?.message || error.message });
  }
};

// UPDATE
exports.updateMess = async (req, res) => {
  try {
    const mess = await Mess.findByPk(req.params.id);

    if (!mess) {
      return res.status(404).json({ message: "Mess not found" });
    }

    await mess.update(req.body);
    res.status(200).json(mess);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE
exports.deleteMess = async (req, res) => {
  try {
    const mess = await Mess.findByPk(req.params.id);

    if (!mess) {
      return res.status(404).json({ message: "Mess not found" });
    }

    await mess.destroy();
    res.status(200).json({ message: "Mess deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
