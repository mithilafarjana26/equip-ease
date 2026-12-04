import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { admin } from "better-auth/plugins"




const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db("equip-ease-server");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
    emailAndPassword: { 
    enabled: true, 
  }, 
  user: {
        additionalFields: {
            role: {
                type: "string",
                required: false,
                input: false,
                defaultValue: "customer",
            },
        },
    },
      plugins: [
        admin({
            defaultRole: "customer",
        }),
    ],
});