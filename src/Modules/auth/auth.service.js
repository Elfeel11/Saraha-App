import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from "../../common/Response/response.js";
import UserModel from "../../DB/model/user.model.js";
import * as DBRepo from "../../DB/db.repository.js";
import { compareValue, hashValue } from "../../common/Security/hash.js";
import CryptoJS from "crypto-js";
import {
  ECRYPTION_kEY,
  TOKEN_SIGNATURE_USER_ACCESS as signature,
} from "../../../config/app.config.js";
import { TokenType } from "../../common/Enums/token.enums.js";
import { generateToken, getSignature } from "../../common/Security/token.js";
import { OAuth2Client } from "google-auth-library";
import { ProviderEnum } from "../../common/Enums/user.enums.js";

export async function signUp(bodyData) {
  const { email } = bodyData;

  const isEmail = await DBRepo.findone({
    model: UserModel,
    filters: { email },
  });

  if (isEmail) {
    return ConflictException("email already exist");
  }

  bodyData.password = await hashValue({ plainText: bodyData.password });

  const phoneEncrypted = CryptoJS.AES.encrypt(
    bodyData.phone,
    ECRYPTION_kEY,
  ).toString();

  bodyData.phone = phoneEncrypted;

  const result = await DBRepo.create({
    model: UserModel,
    insertdata: bodyData,
  });

  return result;
}

export async function logIn(bodyData, url) {
  const { email, password } = bodyData;

  const user = await DBRepo.findone({ model: UserModel, filters: { email } });

  if (!user) {
    return NotFoundException("invaild Info");
  }

  const isPasswordValid = await compareValue({
    plainvalue: password,
    hashedvalue: user.password,
  });

  if (!isPasswordValid) {
    return NotFoundException("invaild Info");
  }

  const { accessSignature, refreshSignature } = getSignature(user.role);

  const access_token = generateToken({
    signature: accessSignature,
    options: {
      noTimestamp: true,
      subject: user._id.toString(),
      expiresIn: 60 * 10,
      issuer: url,
      audience: [user.role, TokenType.Access],
    },
  });

  const refersh_token = generateToken({
    signature: refreshSignature,
    options: {
      noTimestamp: true,
      subject: user._id.toString(),
      expiresIn: "180 days",
      issuer: url,
      audience: [user.role, TokenType.Refresh],
    },
  });

  const bytes = CryptoJS.AES.decrypt(user.phone, ECRYPTION_kEY);
  const originalText = bytes.toString(CryptoJS.enc.Utf8);

  user.phone = originalText;
  return {
    Status: "logged in",
    accsess_token: access_token,
    refersh_token: refersh_token,
  };
}

async function verifyGoogleToken(idToken) {
  const client = new OAuth2Client();

  const ticket = await client.verifyIdToken({
    idToken,
    audience:
      "214071014575-7j314vjdlafsieg457b3vlfa4v6kfmf6.apps.googleusercontent.com",
  });
  const payload = ticket.getPayload();
  return payload;
}

export async function signUpWithGmail(bodyData) {
  const { idToken } = bodyData;

  const payloadGoogleToken = await verifyGoogleToken(idToken);

  if (!payloadGoogleToken.email_verified) {
    return BadRequestException("email must be verified");
  }

  const user = await DBRepo.findone({
    model: UserModel,
    filters: { email: payloadGoogleToken.email },
  });

  if (user) {
    if (user.provider == ProviderEnum.System) {
      return BadRequestException(
        "Account already exists, Signup with your email and Password",
      );
    }
    return; //loginWithGoogle
  }

  const newUser = await DBRepo.create({
    model: UserModel,
    insertdata: {
      email: payloadGoogleToken.email,
      userName: payloadGoogleToken.name,
      profilePic: payloadGoogleToken.picture,
      confirmEmail: true,
      provider: ProviderEnum.Google,
    },
  });
  return newUser;
}
