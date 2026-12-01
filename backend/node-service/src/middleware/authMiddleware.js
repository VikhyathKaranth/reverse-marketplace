import jwt from "jsonwebtoken";

const jwtSecret = () => {
    if (process.env.JWT_SECRET) return process.env.JWT_SECRET;
    if (process.env.NODE_ENV === "production") throw new Error("JWT_SECRET is not configured");
    return "local-development-only-change-before-hosting";
};

export const verifyAccessToken = (token) => {
    return jwt.verify(token, jwtSecret());
};

export const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    let tokenError;

    // JWT authentication
    if (authHeader && authHeader.startsWith("Bearer ")) {
        try {
            const token = authHeader.split(" ")[1];
            const decoded = verifyAccessToken(token);

            req.user = {
                id: Number(decoded.id ?? decoded.sub)
            };

            if (!Number.isSafeInteger(req.user.id) || req.user.id <= 0) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid user identity in token"
                });
            }

            return next();
        } catch (error) {
            tokenError = error;
        }
    }

    // Development-only authentication
    if (process.env.NODE_ENV !== "production") {
        const userId = Number(req.headers["x-user-id"]);

        if (Number.isSafeInteger(userId) && userId > 0) {
            req.user = { id: userId };
            return next();
        }
    }

    return res.status(401).json({
        success: false,
        message: tokenError ? "Invalid or expired token" : "Authentication required"
    });
};
