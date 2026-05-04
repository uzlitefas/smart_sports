export const login = () => {
  localStorage.setItem("auth", "true");
};

export const logout = () => {
  localStorage.removeItem("auth");
};

export const isAuth = () => {
  return localStorage.getItem("auth") === "true";
};