const { connectToMongoDB } = require("./config/db");

const main = async () => {
  await connectToMongoDB();
  console.log("Hello developer");
};

main();
