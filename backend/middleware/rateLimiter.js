import ratelimiter from "../config/upstash.js";

const rateLimiter = async(req, res, next) => {
    try {
        //here we just kept it simple by using a static key "my-rate-limit"
        const {success} = await ratelimiter.limit("my-rate-limit");

        if (!success) {
            return res.status(429).json({ message: "Too many requests, please try again later." });
        }
        next();
        }catch (error) {
        console.error("Rate Limiter Error:", error);
        next(error);
        }
}

export default rateLimiter;