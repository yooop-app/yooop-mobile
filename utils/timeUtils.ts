/**
 * Converts a timestamp to human-readable relative time
 * @param timestamp - ISO string or Date object
 * @returns string like "45 minutes ago", "2 hours ago", "3 days ago"
 */
export const getTimeAgo = (timestamp: string | Date): string => {
  const now = new Date();
  const past = new Date(timestamp);
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  // If the timestamp is in the future, return "Just now"
  if (diffInSeconds < 0) {
    return 'Just now';
  }

  // Less than 1 minute
  if (diffInSeconds < 60) {
    return 'Just now';
  }

  // Less than 1 hour
  if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
  }

  // Less than 1 day
  if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours} hour${hours === 1 ? '' : 's'} ago`;
  }

  // Less than 1 week
  if (diffInSeconds < 604800) {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days} day${days === 1 ? '' : 's'} ago`;
  }

  // Less than 1 month
  if (diffInSeconds < 2592000) {
    const weeks = Math.floor(diffInSeconds / 604800);
    return `${weeks} week${weeks === 1 ? '' : 's'} ago`;
  }

  // Less than 1 year
  if (diffInSeconds < 31536000) {
    const months = Math.floor(diffInSeconds / 2592000);
    return `${months} month${months === 1 ? '' : 's'} ago`;
  }

  // More than 1 year
  const years = Math.floor(diffInSeconds / 31536000);
  return `${years} year${years === 1 ? '' : 's'} ago`;
};

/**
 * Formats a timestamp to a specific date format
 * @param timestamp - ISO string or Date object
 * @param format - 'short', 'long', or 'time'
 * @returns formatted date string
 */
export const formatDate = (timestamp: string | Date, format: 'short' | 'long' | 'time' = 'short'): string => {
  const date = new Date(timestamp);
  
  switch (format) {
    case 'short':
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
      });
    case 'long':
      return date.toLocaleDateString('en-US', { 
        weekday: 'long',
        year: 'numeric', 
        month: 'long', 
        day: 'numeric'
      });
    case 'time':
      return date.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true
      });
    default:
      return date.toLocaleDateString();
  }
};
