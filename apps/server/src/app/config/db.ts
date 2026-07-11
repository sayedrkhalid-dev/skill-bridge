const { MongoClient } = require("mongodb");
const { MONGODB_URI } = require("./env");

const client = new MongoClient(MONGODB_URI);

export const connectToMongoDB = async () => {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
};

// Call this only when your application terminates
export const disconnectFromMongoDB = async () => {
  await client.close();
};
