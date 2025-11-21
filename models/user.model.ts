export interface User {
  _id?: string;
  name?: string;
  email?: string;
  bio?: string;
  avatarUrl?: string;
  resetToken?: string;
  companyName?: string;
  industry?: string;
  industryRoles?: string[];
  locationName?: string;
  createdAt?: string;
  updatedAt?: string;
}
