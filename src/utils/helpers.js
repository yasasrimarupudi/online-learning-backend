const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const hashPassword = async (plain) => bcrypt.hash(plain, 10);
const comparePassword = async (plain, hash) => bcrypt.compare(plain, hash);

const generateToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET || "secret", {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

module.exports = { hashPassword, comparePassword, generateToken };
