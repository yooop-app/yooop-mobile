export const mapUserProfile = (data: any) => {
  if (data) {
    return {
      _id: data?.results?.user?._id,
      avatarUrl: data?.results?.user?.avatarUrl,
      name: data?.results?.user?.name,
      bio: data?.results?.user?.bio,
      email: data?.results?.user?.email,
      industry: data?.results?.user?.industry,
      industryRole: data?.results?.user?.industryRole,
      locationName: data?.results?.user?.locationName,
    };
  }
};
