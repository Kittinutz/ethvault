const express = require("express");
const { getContractdETH } = require("../controllers/kittinutController");
const router = express.Router();

router.route("/").get((req, res) => {
  res.send("Helllo");
});
router.route("/erc-20/:contractAddress").get(getContractdETH);

module.exports = router;
