const validateName = (name) => {
  return name && name.length >= 20 && name.length <= 60;
};

const validateAddress = (address) => {
  return address && address.length <= 400;
};

const validatePassword = (password) => {
  return /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/.test(password);
};

const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

module.exports = {
  validateName,
  validateAddress,
  validatePassword,
  validateEmail,
};