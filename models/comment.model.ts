export interface Comment {
  _id: string;
  post: string;
  author: Author;
}

interface Author {
  _id: string;
}