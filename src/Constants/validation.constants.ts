export const Validation_Message = {
  NAME: {
    MIN: "Name must be at least 2 characters",
    MAX: "Name must not exceed 50 characters",
    INVALID: "Name can only contain English and Bengali letters with spaces",
  },
  EMAIL: {
    INVALID: "Please provide a valid email address",
    FORMAT: "Invalid email format",
  },
  PASSWORD: {
    MIN: "Password must be at least 8 characters long",
    MAX: "Password is too long",
    PATTERN:
      "Password must contain: 1 lowercase letter, 1 uppercase letter, 1 number, and 1 special character (@$!%*?&)",
  },
  PHONE: {
    INVALID:
      "Please provide a valid Bangladeshi phone number (e.g., 01712345678 or +8801712345678)",
  },
  ADDRESS: {
    MIN: "Address must be at least 5 characters",
    MAX: "Address must not exceed 200 characters",
  },
};
export const Regex_Pattern = {
  NAME: /^[a-zA-Z\s\u0980-\u09FF]+$/,
  EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/,
  BD_PHONE: /^(\+8801|01)[3-9]\d{8}$/,
};
