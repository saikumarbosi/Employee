const router = require("express").Router();
const Employee = require("../models/Employee");
const multer = require("multer");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (_, file, cb) => cb(null, Date.now() + file.originalname)
});
const upload = multer({ storage });

router.get("/", async (_, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

router.post("/", upload.single("profileImage"), async (req, res) => {
  const employee = new Employee({
    ...req.body,
    profileImage: req.file ? req.file.path : ""
  });
  await employee.save();
  res.json(employee);
});

router.put("/:id", upload.single("profileImage"), async (req, res) => {
  const data = { ...req.body };
  if (req.file) data.profileImage = req.file.path;

  const updated = await Employee.findByIdAndUpdate(req.params.id, data, { new: true });
  res.json(updated);
});

// UPDATE employee
router.put("/:id", upload.single("profileImage"), async (req, res) => {
  try {
    const updatedData = {
      fullName: req.body.fullName,
      gender: req.body.gender,
      dob: req.body.dob,
      state: req.body.state,
      isActive: req.body.isActive,
    };

    if (req.file) {
      updatedData.profileImage = req.file.path;
    }

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: "Update failed", error });
  }
});

router.put("/:id/status", async (req, res) => {
  const emp = await Employee.findById(req.params.id);
  emp.isActive = !emp.isActive;
  await emp.save();
  res.json(emp);
});



router.delete("/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

router.patch("/:id/status", async (req, res) => {
  const emp = await Employee.findById(req.params.id);
  emp.isActive = !emp.isActive;
  await emp.save();
  res.json(emp);
});

module.exports = router;
