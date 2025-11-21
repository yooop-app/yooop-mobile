import React, { useState, useEffect } from 'react';
import { StyleSheet, TouchableOpacity, Image, Platform, View } from 'react-native';

import { launchImageLibrary } from 'react-native-image-picker';
import close from '../assets/images/close.png';
import { COLORS } from '../styles/Theme';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { SessionService } from '../services';
import { useUploadPhoto } from '../hooks';
import CustomText from './CustomText';
import { Layout } from '../styles';
import upload from '../assets/images/upload.png';
import Video from 'react-native-video';
import Toast from 'react-native-toast-message';

const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/heic', 'image/heif', 'video/mp4', 'video/quicktime'];

const MediaInput = ({
  inputLabel,
  uploadTitle,
  uploadSubtitle,
  onPress,
  isUploading,
  selectedMedia,
  onRemove,
}: {
  inputLabel?: string;
  uploadTitle?: string;
  uploadSubtitle?: string;
  onPress: () => void;
  isUploading: boolean;
  selectedMedia?: { uri: string; type?: string } | null;
  onRemove?: () => void;
}) => (
  <View style={styles.addMediaContainer}>
    {inputLabel && <CustomText style={styles.addMediaLabel}>{inputLabel}</CustomText>}
    <View style={styles.addMediaUploadArea}>
      <TouchableOpacity style={styles.addMediaTouchable} onPress={onPress} disabled={isUploading}>
        {selectedMedia ? (
          (() => {
            const isVideo = selectedMedia?.type?.includes('video') || /\.(mp4|mov)$/i.test(selectedMedia?.uri ?? '');

            if (isVideo) {
              return (
                <View style={styles.addMediaSelectedContainer}>
                  <Video
                    source={{ uri: selectedMedia.uri }}
                    style={styles.addMediaSelected}
                    resizeMode="cover"
                    paused={true}
                    muted={true}
                    repeat={false}
                    controls={false}
                  />
                </View>
              );
            }

            return (
              <View style={styles.addMediaSelectedContainer}>
                <Image source={{ uri: selectedMedia.uri }} style={styles.addMediaSelected} resizeMode="cover" />
              </View>
            );
          })()
        ) : (
          <View style={styles.addMediaContent}>
            <View style={styles.addMediaIcon}>
              <Image source={upload} style={Layout.icon20} />
            </View>
            {uploadTitle && <CustomText style={styles.addMediaTitle}>{uploadTitle}</CustomText>}
            {uploadSubtitle && <CustomText style={styles.addMediaSubtitle}>{uploadSubtitle}</CustomText>}
          </View>
        )}
      </TouchableOpacity>
      {selectedMedia && (
        <TouchableOpacity style={styles.addMediaCloseButton} onPress={onRemove}>
          <Image source={close} style={styles.addMediaCloseIcon} />
        </TouchableOpacity>
      )}
    </View>
  </View>
);

interface UploadMediaProps {
  initMedia?: string;
  uploadTitle?: string;
  uploadSubtitle?: string;
  inputLabel?: string;
  mediaType?: 'photo' | 'video' | 'mixed';
  onSubmit?: (value: string) => void;
}

const UploadMedia = ({ initMedia, inputLabel, uploadTitle, uploadSubtitle, mediaType = 'photo', onSubmit }: UploadMediaProps) => {
  const [media, setMedia] = useState<{ uri: string; type?: string } | null>(null);
  const { mutate: uploadPhoto, isPending: isUploadPhotoPending } = useUploadPhoto();

  useEffect(() => {
    if (initMedia) {
      setMedia({ uri: initMedia });
    }
  }, [initMedia]);

  useEffect(() => {
    const handleIOSGalleryLimitedPermission = async () => {
      const status = await check(PERMISSIONS.IOS.PHOTO_LIBRARY);
      if (status === RESULTS.LIMITED) {
        await SessionService.storeItem('IOSGalleryPermission', status);
      } else {
        await SessionService.removeStoredItem('IOSGalleryPermission');
      }
    };

    handleIOSGalleryLimitedPermission();
  }, []);

  const handleRemoveImage = () => {
    setMedia(null);
    onSubmit?.('');
  };

  const handleChooseGallery = async () => {
    if (Platform.OS === 'ios') {
      const granted = await request(PERMISSIONS.IOS.PHOTO_LIBRARY);

      if (granted === RESULTS.BLOCKED) {
        await SessionService.removeStoredItem('IOSGalleryPermission');
        // Gallery no access modal
      }

      if (granted === RESULTS.LIMITED) {
        const galleryPermission = await SessionService.getStoredItem('IOSGalleryPermission');
        if (galleryPermission === RESULTS.LIMITED) {
          const response = await launchImageLibrary({ mediaType, maxWidth: 600, maxHeight: 600 });

          if (response.didCancel || !response.assets?.length) return;

          const asset = response.assets[0];
          uploadSelectedMedia(asset);
        }

        await SessionService.storeItem('IOSGalleryPermission', granted);
      }

      if (granted === RESULTS.GRANTED) {
        await SessionService.removeStoredItem('IOSGalleryPermission');
        const response = await launchImageLibrary({ mediaType, maxWidth: 600, maxHeight: 600 });

        if (response.didCancel || !response.assets?.length) return;

        const asset = response.assets[0];
        uploadSelectedMedia(asset);
      }
    } else {
      const granted = await request(
        Number(Platform.Version) >= 33 ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE
      );

      if (granted === RESULTS.BLOCKED) {
        // Gallery no access modal
      }

      if (granted === RESULTS.GRANTED) {
        const response = await launchImageLibrary({ mediaType, maxWidth: 600, maxHeight: 600 });

        if (response.didCancel || !response.assets?.length) return;

        const asset = response.assets[0];
        uploadSelectedMedia(asset);
      }
    }
  };

  const uploadSelectedMedia = (asset: any) => {
    const { uri, fileName, type } = asset;

    // ✅ Validate file type
    if (!ALLOWED_TYPES.includes(type)) {
      Toast.show({ type: 'info', text1: 'Info', text2: 'Only JPG, JPEG, PNG, WEBP, HEIC, HEIF, MOV and MP4 files are allowed.' });
      return;
    }

    const formData = new FormData();
    formData.append('file', {
      uri: uri,
      name: fileName,
      type: type,
    } as any);

    uploadPhoto(formData as any, {
      onSuccess: res => {
        if (res?.results) {
          setMedia({ uri: res.results, type });
          onSubmit?.(res.results);
        }
      },
    });
  };

  return (
    <MediaInput
      inputLabel={inputLabel}
      uploadTitle={uploadTitle}
      uploadSubtitle={uploadSubtitle}
      onPress={handleChooseGallery}
      isUploading={isUploadPhotoPending}
      selectedMedia={media}
      onRemove={handleRemoveImage}
    />)
};

const styles = StyleSheet.create({
  addMediaContainer: {
    marginBottom: 16,
  },
  addMediaLabel: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 14,
    color: COLORS.darkGray,
    marginBottom: 8,
  },
  addMediaUploadArea: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    borderStyle: 'solid',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    backgroundColor: COLORS.lightGray,
  },
  addMediaTouchable: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addMediaContent: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  addMediaIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.pink,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  addMediaTitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: COLORS.darkGray,
    marginBottom: 4,
  },
  addMediaSubtitle: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: COLORS.darkGray,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  addMediaSelectedContainer: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
    overflow: 'hidden',
  },
  addMediaSelected: {
    width: '100%',
    height: '100%',
  },
  addMediaCloseButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 26,
    height: 26,
    borderRadius: 12,
    backgroundColor: COLORS.pink,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  addMediaCloseIcon: {
    width: 12,
    height: 12,
    tintColor: COLORS.white,
  },
});

export default UploadMedia;
