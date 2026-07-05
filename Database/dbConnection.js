import mongoose from "mongoose";

// export function dbConnection() {
//   mongoose
//     .connect(`mongodb+srv://ecommerce:ecommerce123@cluster0.b649qmo.mongodb.net/Ecommerce-App`)
//     .then(() => {
//       console.log("DB Connected Succesfully");
//     })
//     .catch((error) => {
//       console.log("DB Failed to connect", error);
//     });
// }


// export function dbConnection() {
//   mongoose
//     .connect(`mongodb://prakhyat:PxMx898@ac-nv29bwy-shard-00-00.uqd2cdx.mongodb.net:27017,ac-nv29bwy-shard-00-01.uqd2cdx.mongodb.net:27017,ac-nv29bwy-shard-00-02.uqd2cdx.mongodb.net:27017/?ssl=true&replicaSet=atlas-6rp2u1-shard-0&authSource=admin&appName=C1-Fube`)
//     .then(() => {
//       console.log("DB Connected Succesfully");
//     })
//     .catch((error) => {
//       console.log("DB Failed to connect", error);
//     });
// }


const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`DB Connected Successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error('DB Failed to connect', error);
    process.exit(1);
  }
};

 export default connectDB;