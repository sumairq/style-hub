const jwt = require('jsonwebtoken');

// Issue a signed JWT that embeds the user id and role.
// The role is embedded so the admin middleware can authorize without a DB hit.
function generateToken(user) {
  return jwt.sign(
    { id: user._id.toString(), role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

module.exports = generateToken;
