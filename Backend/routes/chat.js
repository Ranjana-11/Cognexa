///yha saare routes define honge
import express from "express";
import Thread from "../models/thread.js"
import getGeminiResponse from "../util/GeminiAPI.js"

const router = express.Router();

router.post("/test", async(req, res) => {
  try{
    const thread = new Thread({
      threadId: "xyz",
      title: "Testing with thread"
    });
    const response = await thread.save() //db me save thread ko
    res.send(response);
  }
  catch(err){
    console.log(err);
    res.status(500).json({err: "failed to save in db"})
  }
}
)

//get all threads
router.get("/thread", async(req, res) => {
  try{
  const threads= await Thread.find({}).sort({updatedAt: -1});
  //-1 measn descending order me top recent search vla thread aye 
  res.json(threads);
  }
  catch(err){
    console.log(err);
       res.status(500).json({err: "failed to fetch threads"});
  }
})

//get specific thread
router.get("/thread/:threadId" , async(req, res) => {
  const {threadId} = req.params;
  try{
  const thread = await Thread.findOne({threadId});

  if(!thread){
   return res.status(404).json({error : "Thread not found" });
  }
  res.json(thread.messages)
  }catch(err){
    console.log(err);
      res.status(500).json({err: "failed to fetch chat"});
  }
})

//delete thread
router.delete("/thread/:threadId", async(req, res) => {
  const {threadId} = req.params;
  try{
   const deletedThread = await Thread.findOneAndDelete({threadId});

   if(!deletedThread){
     res.status(404).json({error : "Thread not found" });
   }
   res.status(200).json({success: "Thread deleted successfully"});
  }
  catch(err){
    console.log(err);
      res.status(500).json({err: "failed to fetch chat"});
  }
})




// router.get("/clear-db", async (req, res) => {
//   await Thread.deleteMany({});
//   res.send("All threads deleted");
// });

//to dlt all the db data





router.post("/chat", async(req, res) => {
  const {threadId, message} = req.body;

  if(!threadId || !message){
    return res.status(500).json({err: "missing required fields"});
  }
  try{
     let thread  = await Thread.findOne({threadId});

     if(!thread){
      thread = new Thread({
        threadId,
        title: message,
        messages: [{role: "user", content: message}]
      })
     }else{
      thread.messages.push({role: "user", content: message});
     }
  
      const assistantreply =await  getGeminiResponse(message);
      thread.messages.push({role: "assistant", content: assistantreply});
      thread.updatedAt = new Date();

      await thread.save();
      res.json({reply: assistantreply})

  }catch(err){
    console.log(`ye hai error : ${err}`);
     res.status(500).json({err: "ye hai error Something went wrong "});
  }
})
export default router;