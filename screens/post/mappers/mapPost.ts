export const mapPost = (data: any) => {
  return {
    _id: data?.results?.post?._id,
    type: data?.results?.post?.type,
    title: data?.results?.post?.title,
    mediaUrls: data?.results?.post?.mediaUrls,
    videoUrl: data?.results?.post?.videoUrl,
    content: data?.results?.post?.content,
    startDate: data?.results?.post?.startDate,
    startTime: data?.results?.post?.startTime,
    endDate: data?.results?.post?.endDate,
    endTime: data?.results?.post?.endTime,
    eventType: data?.results?.post?.eventType,
    locationName: data?.results?.post?.locationName,
    availableSeats: data?.results?.post?.availableSeats
  }
}