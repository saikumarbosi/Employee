const router = require("express").Router();

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (email && password) {
    return res.json({ success: true, token: "mock-token" });
  }

  res.status(401).json({ success: false });
});

module.exports = router;
