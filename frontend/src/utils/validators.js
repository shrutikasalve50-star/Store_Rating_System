export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePassword = (password) => {
  // 8–16 chars, 1 uppercase, 1 special char
  const regex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/;
  return regex.test(password);
};

export const validateName = (name) => {
  return name.length >= 20 && name.length <= 60;
};

export const validateAddress = (address) => {
  return address.length <= 400;
};