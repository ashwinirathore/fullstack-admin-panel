
const router = require("express").Router();
const Subscriber = require("../models/Subscriber");

router.post("/", async (req,res)=>{
  const sub = await Subscriber.create(req.body);
  res.json(sub);
});

router.get("/", async (req,res)=>{
  res.json(await Subscriber.find());
});

module.exports = router;
