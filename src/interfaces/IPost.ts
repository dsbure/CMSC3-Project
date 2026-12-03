export interface IPost {
  id: string;
  sender: string;
  // TODO: add mediaaaaaargh
  postContent: string;
  postMedia?: string[];
  created: Date;

  likes: number;
  isLiked?: boolean;
  comments: IComment[]; // arraych
};

export interface IComment {

  sender: string;
  text: string;
  created: Date;
}
