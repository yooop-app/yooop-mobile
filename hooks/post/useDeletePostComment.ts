import { useMutation } from '@tanstack/react-query';
import { API } from '../../services';

const deleteComment = async ({ postId, commentId }: { postId: string; commentId: string }) => {
  const res = await API.delete(`/posts/${postId}/comments/${commentId}`);
  return res?.data;
};

export const useDeletePostComment = () => {
  return useMutation({
    mutationFn: deleteComment,
  });
};
