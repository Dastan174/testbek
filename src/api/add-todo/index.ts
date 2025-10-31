import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { api_url } from "..";

export const usePostMutation = () => {
  return useMutation({
    mutationFn: async (body) => {
      const response = await api_url.post("/test-product", body);
      return response.data;
    },
  });
};
