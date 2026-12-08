import app from './src/app.js'
import "./src/services/ai.service.js";
import "./src/services/graph.service.js"
import path from  "path"
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("*name",(req,res)=>{
    res.sendFile(path.join(__dirname + "/public/index.html"))
})


app.listen(3000,()=>{
    console.log("Server is running...")
})