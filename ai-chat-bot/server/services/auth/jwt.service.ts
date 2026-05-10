import jwt from "jsonwebtoken";

const config = useRuntimeConfig();

//========= sign token =====

export const generateTokens = (userId: string) => {
  const accessToken = jwt.sign({ userId }, config.jwtAccessSecret, {
    expiresIn: "15m",
  });

  const refreshToken = jwt.sign({ userId }, config.jwtRefreshSecret, {
    expiresIn: "7d",
  });

  return { accessToken, refreshToken };
};

//=========== verify token =======

export const verifyAccessToken = (token: string) => {
  return jwt.verify(token, config.jwtAccessSecret);
};
