import { getUser, saveUser, clearUser } from "./storage";

// Login function: validate email & password
export const loginUser = (email, password) => {
  const user = getUser();
  if (!user) return { success: false, message: "No user found, please signup" };

  if (user.email === email && user.password === password) {
    return { success: true, user };
  } else {
    return { success: false, message: "Invalid email or password" };
  }
};

// Logout function
export const logoutUser = () => {
  clearUser();
};

// Check if user is logged in
export const isLoggedIn = () => {
  const user = getUser();
  return !!user;
};
