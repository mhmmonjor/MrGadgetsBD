const authorizePermissions = (...requiredPermissions) => {
    return (req, res, next) => {
        // Check Admin Authentication
        if (!req.admin) {
            return res.status(401).json({
                success: false,
                message: "Authentication required",
            });
        }

        // Owner has full access
        if (req.admin.role === "owner") {
            return next();
        }

        // Check Staff Permissions
        const hasPermission = requiredPermissions.every((permission) =>
            req.admin.permissions.includes(permission)
        );

        if (!hasPermission) {
            return res.status(403).json({
                success: false,
                message: "You do not have the required permission",
            });
        }

        next();
    };
};

module.exports = authorizePermissions;