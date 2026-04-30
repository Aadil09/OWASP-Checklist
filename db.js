// Fake DB with sensitive info
module.exports = {
  users: [
    { id: 1, username: "admin", password: "admin123", token: "SECRET_TOKEN_123" }
  ]
};
