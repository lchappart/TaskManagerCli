export type ValidationResult = { valid: boolean; errors?: string[] };

export const isEmail = (value?: string): boolean => {
  if (!value) return false;
  // simple RFC-like regex
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(value);
};

export const validateStringLength = (value: unknown, min = 1, max = 1024): boolean => {
  if (typeof value !== "string") return false;
  return value.length >= min && value.length <= max;
};

export const validateDateString = (value?: string): boolean => {
  if (!value) return false;
  const d = Date.parse(value);
  return !Number.isNaN(d);
};

export const validateNumber = (value: unknown): boolean => {
  return typeof value === "number" && Number.isFinite(value);
};

// Resource-specific validators
export const validateTask = (obj: any, isUpdate = false): ValidationResult => {
  const errors: string[] = [];
  if (!isUpdate || obj.title !== undefined) {
    if (!validateStringLength(obj.title, 1, 200)) errors.push("title must be a non-empty string (1..200)");
  }
  if (!isUpdate || obj.completed !== undefined) {
    if (typeof obj.completed !== "boolean") errors.push("completed must be boolean");
  }
  return { valid: errors.length === 0, errors };
};

export const validateUser = (obj: any, isUpdate = false): ValidationResult => {
  const errors: string[] = [];
  if (!isUpdate || obj.firstName !== undefined) {
    if (!validateStringLength(obj.firstName, 1, 100)) errors.push("firstName must be a non-empty string");
  }
  if (!isUpdate || obj.lastName !== undefined) {
    if (!validateStringLength(obj.lastName, 1, 100)) errors.push("lastName must be a non-empty string");
  }
  if (obj.email !== undefined) {
    if (!isEmail(obj.email)) errors.push("email is not valid");
  }
  return { valid: errors.length === 0, errors };
};

export default {
  isEmail,
  validateStringLength,
  validateDateString,
  validateNumber,
  validateTask,
  validateUser,
};
