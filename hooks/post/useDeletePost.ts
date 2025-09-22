import { useMutation } from '@tanstack/react-query';
import { API } from '../../services';

const deletePost = async (postId: string) => {
  const res = await API.delete(`/posts/${postId}`);
  return res?.data;
};

export const useDeletePost = () => {
  return useMutation({
    mutationFn: deletePost,
  });
};
