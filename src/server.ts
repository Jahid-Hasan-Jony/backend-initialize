import mongoose from "mongoose"
import {Server} from "http"
import app from "./app.js"
import { env } from "./app/config/env.js";




let server: Server;

const startServer = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(env.MONGO_URI)
    console.log("Connected to MongoDB")
    // Start the server
    server = app.listen(env.PORT, () => {
      console.log(`Server is running on http://localhost:${env.PORT} in ${env.NODE_ENV} mode`)
    })
  } catch (error) {
    console.error("Error starting the server:", error)
  }
}

startServer()


process.on("SIGTERM", () => {
  console.log("SIGTERM received. Shutting down gracefully...")
    if (server) {
        server.close(() => {
            console.log("Server closed.")
            process.exit(0)
        })
    }
    process.exit(0)
})


process.on("unhandledRejection", (reason: Error) => {
  console.log("Unhandled Rejection at:", reason.stack || reason)
    if (server) {
        server.close(() => {
            process.exit(1)
        })
    } else {
        process.exit(1)
    }
})

process.on("uncaughtException", (error: Error) => {
  console.log("Uncaught Exception:", error.stack || error)
    if (server) {
        server.close(() => {
            process.exit(1)
        })
    } else {
        process.exit(1)
    }
})

