import React, { useState, useEffect } from 'react';
import { StyleSheet, TouchableOpacity, Image, Platform, ActionSheetIOS, View } from 'react-native';

import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import close from '../assets/images/close.png';
import { COLORS } from '../styles/Theme';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { SessionService } from '../services';
import { useUploadPhoto } from '../hooks';
import CustomText from './CustomText';
import { Layout } from '../styles';
import upload from '../assets/images/upload.png';

const AddMediaStyle = ({
  inputLabel,
  uploadTitle,
  uploadSubtitle,
  onPress,
  isUploading,
  selectedImage,
  onRemove,
}: {
  inputLabel?: string;
  uploadTitle?: string;
  uploadSubtitle?: string;
  onPress: () => void;
  isUploading: boolean;
  selectedImage?: string;
  onRemove?: () => void;
}) => (
  <View style={styles.addMediaContainer}>
    {inputLabel && <CustomText style={styles.addMediaLabel}>{inputLabel}</CustomText>}
    <View style={styles.addMediaUploadArea}>
      <TouchableOpacity style={styles.addMediaTouchable} onPress={onPress} disabled={isUploading}>
        {selectedImage ? (
          <Image source={{ uri: selectedImage }} style={styles.addMediaSelectedImage} resizeMode="cover" />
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
      {selectedImage && (
        <TouchableOpacity style={styles.addMediaCloseButton} onPress={onRemove}>
          <Image source={close} style={styles.addMediaCloseIcon} />
        </TouchableOpacity>
      )}
    </View>
  </View>
);

interface UploadMediaProps {
  initPhoto?: string;
  uploadTitle?: string;
  uploadSubtitle?: string;
  inputLabel?: string;
  onSubmit?: (value: string) => void;
  useAddMediaStyle?: boolean;
}

const UploadMedia = ({ initPhoto, inputLabel, uploadTitle, uploadSubtitle, onSubmit, useAddMediaStyle = false }: UploadMediaProps) => {
  const [photo, setPhoto] = useState<string>('');
  const { mutate: uploadPhoto, isPending: isUploadPhotoPending } = useUploadPhoto();

  useEffect(() => {
    if (initPhoto) {
      setPhoto(initPhoto);
    }
  }, [initPhoto]);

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
    setPhoto('');
    onSubmit?.('');
  };

  const handleSheetOpen = () => {
    ActionSheetIOS.showActionSheetWithOptions(
      {
        options: ['Cancel', 'Take Photo', 'Choose Photo'],
        cancelButtonIndex: 0,
        tintColor: COLORS.black,
        userInterfaceStyle: 'light',
      },
      buttonIndex => {
        if (buttonIndex === 1) {
          handleChooseCamera();
        }
        if (buttonIndex === 2) {
          handleChooseGallery();
        }
      }
    );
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
          const response = await launchImageLibrary({ mediaType: 'photo', maxWidth: 600, maxHeight: 600 });

          if (response.didCancel !== true) {
            const asset = response?.assets?.[0];
            const fileUri = asset?.uri;
            const fileName = asset?.fileName;
            const type = asset?.type;

            const formData = new FormData();
            formData.append('file', {
              uri: fileUri,
              name: fileName,
              type,
            } as any);

            uploadPhoto(formData as any, {
              onSuccess: res => {
                if (res?.results) {
                  setPhoto(res.results);
                  onSubmit?.(res.results);
                }
              },
            });
          }
        }

        await SessionService.storeItem('IOSGalleryPermission', granted);
      }

      if (granted === RESULTS.GRANTED) {
        await SessionService.removeStoredItem('IOSGalleryPermission');
        const response = await launchImageLibrary({ mediaType: 'photo', maxWidth: 600, maxHeight: 600 });

        if (response.didCancel !== true) {
          // const uploadedImage = await UploadService.upload(response.assets[0]);
          // if (uploadedImage) {
          //   setPhoto(() => uploadedImage.results);
          //   onSubmit(uploadedImage.results);
          // }

          const asset = response?.assets?.[0];
          const fileUri = asset?.uri;
          const fileName = asset?.fileName;
          const type = asset?.type;

          const formData = new FormData();
          formData.append('file', {
            uri: fileUri,
            name: fileName,
            type,
          } as any);

          uploadPhoto(formData as any, {
            onSuccess: res => {
              if (res?.results) {
                setPhoto(res.results);
                onSubmit?.(res.results);
              }
            },
          });
        }
      }
    } else {
      const granted = await request(
        Number(Platform.Version) >= 33 ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE
      );

      if (granted === RESULTS.BLOCKED) {
        // Gallery no access modal
      }

      if (granted === RESULTS.GRANTED) {
        const response = await launchImageLibrary({ mediaType: 'photo', maxWidth: 600, maxHeight: 600 });

        if (response.didCancel !== true) {
          const asset = response?.assets?.[0];
          const fileUri = asset?.uri;
          const fileName = asset?.fileName;
          const type = asset?.type;

          const formData = new FormData();
          formData.append('file', {
            uri: fileUri,
            name: fileName,
            type,
          } as any);

          uploadPhoto(formData as any, {
            onSuccess: res => {
              if (res?.results) {
                setPhoto(res.results);
                onSubmit?.(res.results);
              }
            },
          });
        }
      }
    }
  };

  const handleChooseCamera = async () => {
    if (Platform.OS === 'ios') {
      const granted = await request(PERMISSIONS.IOS.CAMERA);

      if (granted === RESULTS.BLOCKED) {
        // Camera no access modal
      }

      if (granted === RESULTS.GRANTED) {
        const response = await launchCamera({ mediaType: 'photo', maxWidth: 600, maxHeight: 600, cameraType: 'front' });

        if (response.errorCode === 'camera_unavailable') {
          // Camera unavailable modal
        } else {
          if (response.didCancel !== true) {
            const asset = response?.assets?.[0];
            const fileUri = asset?.uri;
            const fileName = asset?.fileName;
            const type = asset?.type;

            const formData = new FormData();
            formData.append('file', {
              uri: fileUri,
              name: fileName,
              type,
            } as any);

            uploadPhoto(formData as any, {
              onSuccess: res => {
                if (res?.results) {
                  setPhoto(res.results);
                  onSubmit?.(res.results);
                }
              },
            });
          }
        }
      }
    } else {
      const granted = await request(PERMISSIONS.ANDROID.CAMERA);

      if (granted === RESULTS.BLOCKED) {
        // Camera no access modal
      }

      if (granted === RESULTS.GRANTED) {
        const response = await launchCamera({ mediaType: 'photo', maxWidth: 600, maxHeight: 600, cameraType: 'front' });

        if (response.errorCode === 'camera_unavailable') {
          // Camera unavailable modal
        } else {
          if (response.didCancel !== true) {
            const asset = response?.assets?.[0];
            const fileUri = asset?.uri;
            const fileName = asset?.fileName;
            const type = asset?.type;

            const formData = new FormData();
            formData.append('file', {
              uri: fileUri,
              name: fileName,
              type,
            } as any);

            uploadPhoto(formData as any, {
              onSuccess: res => {
                if (res?.results) {
                  setPhoto(res.results);
                  onSubmit?.(res.results);
                }
              },
            });
          }
        }
      }
    }
  };

  return (
    <AddMediaStyle
      inputLabel={inputLabel}
      uploadTitle={uploadTitle}
      uploadSubtitle={uploadSubtitle}
      onPress={Platform.OS === 'ios' ? handleSheetOpen : handleChooseGallery}
      isUploading={isUploadPhotoPending}
      selectedImage={photo}
      onRemove={handleRemoveImage}
    />
  );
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
  addMediaSelectedImage: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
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
