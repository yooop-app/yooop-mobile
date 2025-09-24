// import { User } from './user.model';

import { Post } from "./post.model.ts";

export interface Experience {
  _id: string;
  // user: User;
  title: string;
  companyName: string;
  description: string;
  locationName: string;
  currentWorkplace: boolean;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
  user: string;
  repost: Post;
}
