import redis from "redis";

// Create Redis client
const client = redis.createClient({
    url: "redis://127.0.0.1:6379",
});

// Handle connection errors
client.on("error",(err)=>{
    console.log("Redis Error",err);
})

async function connectRedis(){

    // Connect to Redis
    await client.connect();

    console.log("Redis connected successfully!");

    // Store data
    await client.set("username", "Sonu kaushik");
    await client.set("email", "sonu@gmail.com");
    
    // Retrieve data
    const username= await client.get("username");
    const email = await client.get("email");
    
    console.log("Username:", username);
    console.log("Email:", email);

    // Delete test data
    await client.del("username", "email");

    console.log("Test data deleted successfully!");


    // Close connection
    await client.quit();
}

connectRedis();