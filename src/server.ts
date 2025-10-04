
import { Server } from "http";
import mongoose from "mongoose";
import app from "./app";
let server: Server;


const startServer = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://touradmin:touradmin@cluster0.x6gil.mongodb.net/tour-management-backend?retryWrites=true&w=majority&appName=Cluster0"
    );

    console.log("Connected to DB");
    server = app.listen(5000,() =>{
        console.log("Server is running on port 5000");
    })
    
  } catch (error) {
    console.error("Error connecting to DB", error);
  }

};
startServer();

process.on("unhandledRejection", (err) =>{
    console.log("Unhandled Rejection, shutting down the server...",err);

    if(server){
        server.close(()=>{
            process.exit(1)
        })
    }
    
    process.exit(1)
})

process.on("uncaughtException", (err) =>{
    console.log("Uncaught Exception, shutting down the server...",err);

    if(server){
        server.close(()=>{
            process.exit(1)
        })
    }
    
    process.exit(1)
})


process.on("SIGTERM", (err) =>{
    console.log("SIGTERM signal recive, shutting down the server...",err);

    if(server){
        server.close(()=>{
            process.exit(1)
        })
    }
    
    process.exit(1)
})
