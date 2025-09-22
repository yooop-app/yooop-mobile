export const mapPost = (data: any) => {
  return {
    _id: data?.results?.post?._id,
    type: data?.results?.post?.type,
    title: data?.results?.post?.title,
    mediaUrls: data?.results?.post?.mediaUrls,
    videoUrl: data?.results?.post?.videoUrl,
    content: data?.results?.post?.content,
  }
}