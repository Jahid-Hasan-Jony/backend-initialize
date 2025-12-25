import express, {type Express,type Request,type Response} from "express"
const app:Express = express()

// Middleware
app.use(express.json())

app.get("/", (req:Request, res:Response) => {
  res.status(200).json({message: "Server is up and running!"})
})

export default app