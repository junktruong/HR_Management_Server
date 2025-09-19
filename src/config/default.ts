export default {
  port: 3333,
  origin: "http://localhost:3000",
  dbUri: "mongodb://localhost:27017/dev",
  saltWorkFactor: 10,
  accessTokenTtl: "15m",
  refreshTokenTtl: "1y",
  googleClientId:
    "",
  googleClientSecret: "",
  googleOauthRedirectUrl: "http://localhost:3333/auth/google/callback",
};
