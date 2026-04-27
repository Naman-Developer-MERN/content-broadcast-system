const express = require("express");
const router = express.Router();

const contentController = require("../controllers/contentcontroller");
const authMiddleware = require("../middlewares/authMiddleware");
const roleMiddleware = require("../middlewares/roleMiddleware");
const upload = require("../utils/upload");

router.get(
  "/live/:teacherId",
  contentController.getLiveContent
);

router.put(
  "/approve/:id",
  authMiddleware,
  roleMiddleware("principal"),
  contentController.approveContent
);

router.put(
  "/reject/:id",
  authMiddleware,
  roleMiddleware("principal"),
  contentController.rejectContent
);

router.post(
  "/upload",
  authMiddleware,
  roleMiddleware("teacher"),
  upload.single("file"),
  contentController.uploadContent
);

module.exports = router;