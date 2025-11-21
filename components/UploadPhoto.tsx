import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, TouchableOpacity, Image, Platform, ActionSheetIOS, View } from 'react-native';

import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { Picker } from '@react-native-picker/picker';
import avatar from '../assets/images/avatar.png';
import editPhoto from '../assets/images/edit_photo.png';
import Layout from '../styles/Layout';
import { COLORS } from '../styles/Theme';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { SessionService } from '../services';
import LinearGradient from 'react-native-linear-gradient';
import { useUploadPhoto } from '../hooks';

const IOSPicker = ({ photo, onPress }: { photo: string; onPress: () => void }) => (
  <TouchableOpacity style={styles.container} onPress={onPress}>
    <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={[COLORS.pink, COLORS.peach]} style={styles.imageGradientContainer}>
      <View style={styles.imageContainer}>
        {photo ? (
          <Image source={{ uri: photo }} resizeMethod="resize" resizeMode="cover" style={styles.image} />
        ) : (
          <Image source={avatar} style={styles.image} />
        )}
      </View>
    </LinearGradient>

    <Image source={editPhoto} style={styles.icon} />
  </TouchableOpacity>
);

const AndroidPicker = ({
  photo,
  onPress,
  pickerRef,
  onChooseCamera,
  onChooseGallery,
}: {
  photo: string;
  onPress: () => void;
  pickerRef: any;
  onChooseCamera: () => void;
  onChooseGallery: () => void;
}) => (
  <>
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        colors={[COLORS.pink, COLORS.peach]}
        style={styles.imageGradientContainer}>
        <View style={styles.imageContainer}>
          {photo ? (
            <Image source={{ uri: photo }} resizeMethod="resize" resizeMode="cover" style={styles.image} />
          ) : (
            <Image source={avatar} style={styles.image} />
          )}
        </View>
      </LinearGradient>

      <Image source={editPhoto} style={styles.icon} />
    </TouchableOpacity>
    <Picker
      ref={pickerRef}
      style={styles.picker}
      itemStyle={styles.pickerItem}
      onValueChange={option => {
        switch (option) {
          case 'Camera':
            onChooseCamera();
            break;
          case 'Gallery':
            onChooseGallery();
            break;
        }
      }}>
      <Picker.Item label="Please select a photo source" value="" />
      <Picker.Item label="Take Photo" value="Camera" />
      <Picker.Item label="Choose Photo" value="Gallery" />
    </Picker>
  </>
);

interface UploadPhotoProps {
  initPhoto?: string;
  onSubmit: (value: string) => void;
}

const UploadPhoto = ({ initPhoto, onSubmit }: UploadPhotoProps) => {
  const [photo, setPhoto] = useState<string>('');
  const picker = useRef<Picker<string | null>>(null);
  const { mutate: uploadPhoto } = useUploadPhoto();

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

  const handleChooseSource = () => {
    if (picker.current) {
      picker.current.focus();
    }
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
                  onSubmit(res.results);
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
                onSubmit(res.results);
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
                onSubmit(res.results);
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
        const response = await launchCamera({ mediaType: 'photo', maxWidth: 200, maxHeight: 200, cameraType: 'back' });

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
                  onSubmit(res.results);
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
        const response = await launchCamera({ mediaType: 'photo', maxWidth: 600, maxHeight: 600, cameraType: 'back' });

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
                  onSubmit(res.results);
                }
              },
            });
          }
        }
      }
    }
  };

  return (
    <View style={Layout.centered}>
      {Platform.OS === 'ios' ? (
        <IOSPicker photo={photo} onPress={handleSheetOpen} />
      ) : (
        <AndroidPicker
          photo={photo}
          onPress={handleChooseSource}
          pickerRef={picker}
          onChooseCamera={handleChooseCamera}
          onChooseGallery={handleChooseGallery}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    marginBottom: 34,
  },
  imageGradientContainer: {
    borderRadius: 100,
    width: 132,
    height: 132,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    width: 125,
    height: 125,
    backgroundColor: COLORS.white,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 114,
    height: 114,
    borderRadius: 100,
  },
  icon: {
    width: 24,
    height: 24,
    position: 'absolute',
    bottom: 8,
    right: 10,
  },
  picker: {
    display: 'none',
    backgroundColor: COLORS.white,
    opacity: 0,
    height: 0,
  },
  pickerItem: {
    fontFamily: 'PlusJakartaSans-Regular',
    color: COLORS.black,
    fontSize: 14,
  },
});

export default UploadPhoto;
