import { Image } from 'react-native';
import { Layout } from '../../styles';

import communityTab from '../../assets/images/community_tab.png';
import communityTabActive from '../../assets/images/community_tab_active.png';
import feedTab from '../../assets/images/feed_tab.png';
import feedTabActive from '../../assets/images/feed_tab_active.png';
import profileTab from '../../assets/images/profile_tab.png';
import profileTabActive from '../../assets/images/profile_tab_active.png';

interface BottomNavigationItemProps {
  name: string;
  isFocused: boolean;
}

const BottomNavigationItem = ({ name, isFocused }: BottomNavigationItemProps) => {
  switch (name) {
    case 'Community':
      return <Image source={isFocused ? communityTabActive : communityTab} style={Layout.icon24} />;

    case 'Feed':
      return <Image source={isFocused ? feedTabActive : feedTab} style={Layout.icon24} />;

    case 'Profile':
      return <Image source={isFocused ? profileTabActive : profileTab} style={Layout.icon24} />;
  }
};

export default BottomNavigationItem;
