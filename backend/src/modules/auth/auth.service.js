
import bcrypt from "bcryptjs";
import User from "../users/user.model.js";

export const registerUser = async (userData) => {
  const { name, email, password, role } = userData;

  // 1. Check whether user already exists
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new Error("User already exists with this email");
  }

  // 2. Hash the password
  const hashedPassword = await bcrypt.hash(password, 12);

  // 3. Create new user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: role || "customer"
  });

  // 4. Return user without password
  const userObject = user.toObject();
  delete userObject.password;

  return userObject;
};


export const loginUser = async (email, password) => {
  // 1. Find user by email
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new Error("Invalid email or password");
  }

  // 2. Compare entered password with stored hash
  const isPasswordMatch = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordMatch) {
    throw new Error("Invalid email or password");
  }

  // 3. Remove password before returning user
  const userObject = user.toObject();
  delete userObject.password;

  return userObject;
};

