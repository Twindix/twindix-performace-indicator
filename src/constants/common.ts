export const DEMO_USERS = [
  { role: "ADMIN",   email: "admin@twindix.com",   password: "password" },
  { role: "MEMBER",  email: "member@twindix.com",  password: "password" },
];

export const commonData = {
    appName: "Twindix Performance Indicator",
    brandName: "Twindix",
    cookie: {
        expiredDate: "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/",
        expiresPrefix: "; expires=",
        pathSuffix: "; path=/",
    },
    token: {
        authorizationHeader: "Authorization",
        bearerPrefix: "Bearer ",
        tokenKey: "twindix_performance_indicator_token",
        expiresAtKey: "twindix_performance_indicator_token_expires_at",
    },
};
