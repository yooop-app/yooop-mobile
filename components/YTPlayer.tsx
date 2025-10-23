import React, { useCallback, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';

const YTPlayer = ({ videoId }: { videoId: string | null }) => {
  const playerRef = useRef(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const onReady = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <View style={styles.container}>
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#ff0000" />
        </View>
      )}

      <YoutubePlayer height={230} play={false} videoId={videoId} ref={playerRef} onReady={onReady} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  loadingOverlay: {
    position: 'absolute',
    zIndex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: 230,
    width: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
});

export default YTPlayer;
