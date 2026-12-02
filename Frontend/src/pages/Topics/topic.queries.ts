
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  topicGetAPI,
  topicPostAPI,
  editTopicAPI,
  deleteTopicAPI,
} from "./topic.api";

import type { ADD_TOPIC_PAYLOAD } from "./topic.types";

export const topicKeys = {
  all: ["topics"] as const,
};

export const useTopics = () => {
  return useQuery({
    queryKey: topicKeys.all,
    queryFn: topicGetAPI,
  });
};

export const useAddTopic = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ADD_TOPIC_PAYLOAD) => topicPostAPI(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: topicKeys.all,
      });
    },
  });
};

export const useEditTopic = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      topic_id,
      payload,
    }: {
      topic_id: string;
      payload: ADD_TOPIC_PAYLOAD;
    }) => editTopicAPI(topic_id, payload),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: topicKeys.all,
      });
    },
  });
};

export const useDeleteTopic = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (topic_id: string) => deleteTopicAPI(topic_id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: topicKeys.all,
      });
    },
  });
};
