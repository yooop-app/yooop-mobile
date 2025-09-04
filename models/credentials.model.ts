export interface UserCredentials {
  name?: string;
  email: string;
  password?: string;
}

export interface ChangePasswordCredentials {
  oldPassword?: string;
  newPassword?: string;
}