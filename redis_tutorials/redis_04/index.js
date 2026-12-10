import redis from "redis";

const client = redis.createClient({
  url: "redis://127.0.0.1:6379",
});

client.on("error",(err)=>{
    console.log("Redis Error:",err)
})

async function main(){

    // Connect to Redis
    await client.connect();

    console.log("Redis connected successfully!");

    // Store key-value with Expiry time
    await client.set("otp", "123456", {
     EX: 60,
    });

    // Retrieve OTP

    const Otp = await client.get("otp");

    console.log("Your OTP is",Otp);

    // Close connection
    await client.quit();


}

main();
