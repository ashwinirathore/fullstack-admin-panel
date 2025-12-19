
const router = require("express").Router();
const Client = require("../models/Client");

router.post("/", async (req,res)=>{
  const client = await Client.create(req.body);
  res.json(client);
});

router.get("/", async (req,res)=>{
  res.json(await Client.find());
});

module.exports = router;
