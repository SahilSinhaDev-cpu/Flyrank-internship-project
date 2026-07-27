import { loginUser, logoutUser, registerUser } from '../../services/authService';

function validate(email: string, password: string) {
  if (!email || !password) throw new Error('Email and password are required.');
  if (password.length < 6) throw new Error('Password must contain at least 6 characters.');
}

export async function register(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  validate(normalizedEmail, password);
  return registerUser(normalizedEmail, password);
}

export async function login(email: string, password: string) {
  const normalizedEmail = email.trim().toLowerCase();
  validate(normalizedEmail, password);
  return loginUser(normalizedEmail, password);
}

export { logoutUser as logout };
