import { TokenType } from "../../common/Enums/token.enums.js";
import { generateToken, getSignature } from "../../common/Security/token.js";

export async function renewToken(userData, url) {
  const { accessSignature } = getSignature(userData.role);

  const newAccessToken = generateToken({
    signature: accessSignature,
    options: {
      noTimestamp: true,
      subject: userData._id.toString(),
      expiresIn: 60 * 10,
      issuer: url,
      audience: [userData.role, TokenType.Access],
    },
  });

  return newAccessToken;
}
