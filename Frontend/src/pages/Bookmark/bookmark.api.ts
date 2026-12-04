
import apiClient from "@/api/apiClient";

import type {
  BookMarkStates,
  BookmarkResponse,
} from "./bookmark.types";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Authentication token not found");
  }

  return {
    Authorization: `Bearer ${token}`,
  };
};

export const bookmarkGetAPI = async (): Promise<BookmarkResponse> => {
  const result = await apiClient.get<BookmarkResponse>("/bookmark", {
    headers: getAuthHeaders(),
  });

  return result.data;
};

export const bookmarkPostAPI = async (payload: BookMarkStates) => {
  const result = await apiClient.post("/bookmark", payload, {
    headers: getAuthHeaders(),
  });

  return result.data;
};

export const deleteBookmarkAPI = async (bookmark_id: string) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Authentication token not found");
  }
  const result = await apiClient.delete(`/bookmark/${bookmark_id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return result.data;
};