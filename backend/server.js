import express from "express";
import cors from "cors";
import { BedrockRuntimeClient, ConverseCommand } from "@aws-sdk/client-bedrock-runtime";


const app = express();
app.use(cors());
app.use(express.json());


const client = new BedrockRuntimeClient({
 region: "us-east-2"
});


// Use your inference profile ARN (works with Converse)
const MODEL_ID = "arn:aws:bedrock:us-east-2:321209673105:application-inference-profile/utuhnsbro3lt";


app.get("/", (req, res) => {
 res.send("Backend is working ✅");
});


app.post("/generate-diet", async (req, res) => {
 const { protein, dietType, restrictions } = req.body;


 const prompt = `
Create a ${dietType} Indian diet plan for ${protein}g protein.
Include paneer, dal, roti, rice, curd.
Avoid: ${restrictions}.
Give protein per meal and total.
Format nicely.
`;


 try {
   const command = new ConverseCommand({
     modelId: MODEL_ID,
     messages: [
       {
         role: "user",
         content: [
           { text: prompt }
         ]
       }
     ]
   });


   const response = await client.send(command);


   // ✅ Extract text safely
   const output =
     response?.output?.message?.content?.[0]?.text ||
     "No output received";


   console.log("RAW:", JSON.stringify(response, null, 2));


   res.json({ output });


 } catch (err) {
   console.error("ERROR:", err);
   res.status(500).json({ error: err.message });
 }
});


app.listen(8000, () => console.log("Server running on port 8000"));
