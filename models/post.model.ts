import { User } from "./user.model";

export interface Post {
  _id: string;
  author: User;
  adminAuthor?: User;
  isPostByAdmin: boolean;
  type: 'post' | 'event' | 'job' | 'funding';
  title: string;
  content: string;
  mediaUrls?: string[];
  videoUrl?: string;
  logoUrl?: string;
  companyName?: string;
  urls?: string[];

  startDate?: any;
  endDate?: any;
  startTime?: string;
  endTime?: string;
  eventType?: 'On site' | 'Online' | 'Hybrid';
  locationName?: string;
  availableSeats?: number;
  attendees?: User[];
  applicants?: string[];
  applicationCount?: number;

  commentCount: number;
  likes: User[];
  likeCount: number;
  repost?: Post;
  repostsBy?: User[];

  createdAt: string;
  updatedAt: string;
}
