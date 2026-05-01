import mongoose, { Types } from "mongoose";
import {
  GenderEnum,
  ProviderEnum,
  RoleEnum,
} from "./../../common/Enums/user.enums.js";

const UserSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      require: true,
      minLength: 3,
      maxLength: 30,
      lowercase: true,
    },

    email: {
      type: String,
      require: true,
      trim: true,
      unique: true,
      validate: {
        validator: function (value) {
          const endsWith = value.trim().split(".");
          if (endsWith == "com") {
            return false;
          }
          return true;
        },
        message: "Email must end with .com",
      },
    },

    password: {
      type: String,
      require: function () {
        return this.provider == ProviderEnum.System;
      },
    },

    phone: String,

    gender: {
      type: String,
      enum: Object.values(GenderEnum),
      default: GenderEnum.Male,
    },

    role: {
      type: String,
      enum: Object.values(RoleEnum),
      default: RoleEnum.User,
    },

    DOB: Date,

    profilePic: String,

    comnfimEmail: {
      type: Boolean,
      default: false,
    },

    provider: {
      type: String,
      enum: Object.values(ProviderEnum),
      default: ProviderEnum.System,
    },
  },
  {
    timestamps: true,
  },
);

UserSchema.virtual("age").get(function () {
  const date = new Date();
  return date.getFullYear() - this.get("DOB").getFullYear();
});

const UserModel = mongoose.model("users", UserSchema);
export default UserModel;
