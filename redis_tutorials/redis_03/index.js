import redis from "redis";

// Create Redis client
const client = redis.createClient({
    url: "redis://127.0.0.1:6379",
});

// Handle connection errors
client.on("error",(err)=>{
    console.log("Redis Error",err);
})

async function main(){

   const user = {
        id: 1,
        name: "Sonu",
        email: "sonu@gmail.com",
        role: "developer",
    };

    // Connect to Redis
    await client.connect();

    console.log("Redis connected successfully!");

    // Store object
    await client.set("user:1", JSON.stringify(user));

 
    // Retrieve object
    const userData= await client.get("user:1");

    // Convert JSON string back into object
    const parsedUser = JSON.parse(userData);
    
    console.log(parsedUser);
    console.log(parsedUser.name);

      // Delete test data
    await client.del("user:1");

    // Close connection
    await client.quit();
}

main();