
export type BookmarkEntries = {
  id: string;
  title: string;
  bookmark_link: string;
  category_id: string;
  category_name: string;
};

export type BookMarkStates = {
  title: string;
  bookmark_link: string;
  category_name: string;
};

export type BookmarkResponse = {
  message: string;
  userBookmarkData: BookmarkEntries[];
};
