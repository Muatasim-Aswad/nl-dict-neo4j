import { insertVerb } from "./data/insertVerb.js";
import { verbs } from "./data/newVerb.js";

export default async function () {
  try {
    // insert verb in an asynchronous way
    await Promise.all(verbs.map(insertVerb));
  } catch (error) {
    console.error("❌ Error", error);
  }
}
