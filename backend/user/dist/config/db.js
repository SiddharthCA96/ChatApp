import mongoose from "mongoose";
console.log(process.env.MONGO_URI);
const connectDb = async () => {
    const url = process.env.MONGO_URI;
    if (!url) {
        throw new Error("MMONGO URO not defined in env vars");
    }
    try {
        await mongoose.connect(url, {
            dbName: "Chatappmicroserviceapp"
        });
        console.log("Connected to mongodb");
    }
    catch (error) {
        console.log("Filed to connect to mongoDB", error);
        process.exit(1);
    }
};
export default connectDb;
//# sourceMappingURL=db.js.map