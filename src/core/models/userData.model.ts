export interface UserData {
  username: string;
  email: string;
  passwordHash: string;
  role?: string;
}

export class LoginData {
  email: string | undefined;
  password: string | undefined;
}
