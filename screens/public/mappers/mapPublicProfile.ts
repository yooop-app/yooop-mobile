export const mapPublicProfile = (data: any) => {
  return {
    _id: data?.results?._id,
    avatarUrl: data?.results?.avatarUrl,
    name: data?.results?.name,
    bio: data?.results?.bio,
    email: data?.results?.email,
    industry: data?.results?.industry,
    industryRole: data?.results?.industryRole,
    locationName: data?.results?.locationName,
  };
};
