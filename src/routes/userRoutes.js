const express = require("express");
const router = express.Router();
const {
  getUserById,
  createUser,
  updateUser,
} = require("../controllers/userController");

router.route("/").post(createUser);
router.route("/:id").get(getUserById).put(updateUser)

module.exports = router;
