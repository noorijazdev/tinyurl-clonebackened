import mongoose from "mongoose";

const URLSchema = new mongoose.Schema({
  longUrl: {
    type: String,
    required: true,
  },
});

const URLs = mongoose.model("URL", URLSchema);
export default URLs;
