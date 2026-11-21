// Login class for handling user authentication and password hashing
import argon2 from "argon2";
import LoginModel from "../models/Login.js";

// Class for handling user login and authentication
export default class Login {
  constructor() {
    this.model = LoginModel;
  }

  // Add a new user to the database with hashed password
  async addUser(userid, password, first = "", last = "") {
    if (await this.getUser(userid)) return false; // duplicate userid
    const hashedPassword = await argon2.hash(password); // Argon2id by default
    await this.model.create({ first, last, userid, password: hashedPassword });
    return true;
  }

  // Get a user from the database by userid
  async getUser(userid) {
    return await this.model.findOne({ userid });
  }

  // Check if a user exists in the database by userid
  async findUser(userid) {
    return Boolean(await this.model.exists({ userid }));
  }

  // Check if the provided password matches the stored hashed password for the user
  async checkPassword(userid, password) {
    const user = await this.getUser(userid);
    return user ? await argon2.verify(user.password, password) : false;
  }
}
