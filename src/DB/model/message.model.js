import mongoose, { Types } from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      require: true,
      minLength: [3, " Message must be more than 5 char "],
      maxLength: [10000, " Message can not be more than 1000 char "],
    },
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },

    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      require: true,
    },
  },
  {
    timestamps: true,
  },
);

const messageModel = mongoose.model("Message", messageSchema);

export default messageModel;
