
const router = require("express").Router();
const Contact = require("../models/Contact");

router.post("/", async (req,res)=>{
  const contact = await Contact.create(req.body);
  res.json(contact);
});

router.get("/", async (req,res)=>{
  res.json(await Contact.find());
});

module.exports = router;
