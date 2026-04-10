export type Track = {
  id: string;
  title: string;
  artist: string;
  plays: string;
  duration: string;
  image: any;
};

export type Artist = {
  id: string;
  name: string;
  followers: string;
  image: any;
};

export type Playlist = {
  id: string;
  title: string;
  description: string;
  image: any;
};

export type Post = {
  id: string;
  user: {
    name: string;
    avatar: any;
  };
  track: Track;
  timeAgo: string;
  likes: number;
  comments: number;
  shares: number;
};

export type Comment = {
  id: string;
  user: string;
  text: string;
  timeAgo: string;
  likes: number;
};
