import express from "express"
import redis from "redis"
import dotenv from "dotenv"
dotenv.config()

const app = express()

const redisClient = redis.createClient({
  url: "redis://localhost:6379"
})

redisClient.on("error", err => console.error("Redis error", err))
await redisClient.connect()

app.get("/",(req,res)=>{
    res.send("Welcome to the WeatherApp")
})

app.get("/weather/:city",async (req,res)=>{
    const {city} = req.params
    
    const cachedData = await redisClient.get(city)
    if(cachedData){
        return res.send(JSON.parse(cachedData))
    }
    
    try{

        const key = process.env.key
        const data = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}`)
        
        const JSONdata = await data.json()
        
        await redisClient.set(city,JSON.stringify(JSONdata),{EX:600});
        res.send(JSONdata)
    }catch(err){
        console.log(err)
        console.log("Something went wrong while fletching data. . . ")
    }
    
})
/**
 * https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}
 */

app.listen(3000,()=>{
    console.log("http://localhost:3000/")
})