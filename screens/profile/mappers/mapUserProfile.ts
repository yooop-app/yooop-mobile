export const mapUserProfile = (data: any) => {
  if (data) {
    return {
      _id: data?.results?.user?._id,
      avatarUrl: data?.results?.user?.avatarUrl,
      name: data?.results?.user?.name,
      bio: data?.results?.user?.bio,
      email: data?.results?.user?.email,
      companyName: data?.results?.user?.companyName,
      industry: data?.results?.user?.industry,
      industryRoles: data?.results?.user?.industryRoles,
      locationName: data?.results?.user?.locationName,
    };
  }
};
