// Regler för fälten på inloggningsskärmarna, samlade så att alla skärmar kräver samma sak.
export const MIN_PASSWORD_LENGTH = 6;

export function isEmail(email: string) {
  return /^\S+@\S+$/.test(email.trim());
}

export function isPassword(password: string) {
  return password.length >= MIN_PASSWORD_LENGTH;
}
