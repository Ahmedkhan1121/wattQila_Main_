/** Shared account form validation for client feedback and server enforcement. */
export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function validateEmail(value: string): string | null {
  const email = normalizeEmail(value);
  if (email.length > 254 || email.length < 3) return "Enter a valid email address.";
  const valid = /^(?=.{3,254}$)(?!.*\.\.)[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(email);
  return valid ? null : "Enter a valid email address.";
}

export function validateFullName(value: string): string | null {
  const name = value.trim().replace(/\s+/g, " ");
  if (name.length < 2 || name.length > 120) return "Name must be between 2 and 120 characters.";
  if (!/^[\p{L}\p{M}\p{N} .,'’\-]+$/u.test(name)) return "Name contains unsupported characters.";
  return null;
}

export function validatePhone(value: string): string | null {
  if (!value.trim()) return "A phone/WhatsApp number is required.";
  if (!/^\+?[0-9().\-\s]{7,24}$/.test(value.trim())) return "Enter a valid phone number.";
  const digitCount = value.replace(/\D/g, "").length;
  return digitCount >= 7 && digitCount <= 15 ? null : "Phone number must contain 7–15 digits.";
}

export function validateNewPassword(value: string): string | null {
  if (value.length < 12 || value.length > 128) return "Password must be 12–128 characters long.";
  if (/[\u0000-\u001f\u007f]/.test(value)) return "Password cannot contain control characters.";
  const requirements = [/[a-z]/.test(value), /[A-Z]/.test(value), /\d/.test(value), /[^A-Za-z0-9\s]/.test(value)];
  if (requirements.filter(Boolean).length < 3) {
    return "Use at least 3 of these: lowercase, uppercase, number, and symbol.";
  }
  return null;
}
