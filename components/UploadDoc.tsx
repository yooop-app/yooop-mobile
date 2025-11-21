import React, { JSX, useState } from 'react';
import { StyleSheet, TouchableOpacity, Image, Platform, View } from 'react-native';

import { COLORS } from '../styles/Theme';
import { useFileUpload } from '../hooks';
import CustomText from './CustomText';
import attach from '../assets/images/attach.png';

import { pick, types } from '@react-native-documents/picker';
import close from '../assets/images/close.png';
import Layout from '../styles/Layout';

interface UploadDocProps {
  label?: string;
  onSubmit: (file: any) => void;
}

interface UploadedFile {
  name: string;
  fileSizeMB: string;
  fileUrl: string;
}

const UploadDoc = ({ label, onSubmit }: UploadDocProps): JSX.Element => {
  const { mutate: upload } = useFileUpload();
  const [file, setFile] = useState<UploadedFile | null>(null);

  const handlePickAndUpload = async () => {
    try {
      const files = await pick({
        type: [types.pdf],
        allowMultiSelection: false,
      });

      // eslint-disable-next-line @typescript-eslint/no-shadow
      const file = files[0];
      if (!file || !file.hasRequestedType) return;

      const formData = new FormData();
      formData.append('file', {
        uri: Platform.OS === 'ios' ? file.uri.replace('file://', '') : file.uri,
        name: file.name,
        type: file.type || 'application/octet-stream',
      } as any);

      upload(formData, {
        onSuccess: (res: any) => {
          if (res && res?.results) {
            setFile(res.results);
            onSubmit(res.results);
          }
        },
      });
    } catch (err) {
      console.log('Picker or Upload Error', err);
    }
  };

  const handleClear = () => {
    setFile(null);
    onSubmit('');
  };

  return (
    <View style={styles.formControl}>
      {label && <CustomText style={styles.label}>{label}</CustomText>}

      <TouchableOpacity style={styles.input} onPress={handlePickAndUpload}>
        {file ? (
          <>
            <CustomText style={styles.fileName}>{file?.name || 'unknown-file-name.pdf'}</CustomText>
            <TouchableOpacity style={styles.iconPosition} hitSlop={{ top: 16, left: 16, bottom: 16, right: 16 }} onPress={handleClear}>
              <Image source={close} style={Layout.icon24} />
            </TouchableOpacity>
          </>
        ) : (
          <>
            <CustomText style={styles.inputPlaceholder}>Attach file</CustomText>
            <View style={styles.iconPosition}>
              <Image source={attach} style={Layout.icon24} />
            </View>
          </>
        )}
      </TouchableOpacity>

      <CustomText style={styles.info}>This file has to be up to 20mb in pdf format</CustomText>
    </View>
  );
};

const styles = StyleSheet.create({
  formControl: {
    marginBottom: 16,
  },
  label: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 14,
    color: COLORS.darkGray,
    marginBottom: 8,
  },
  input: {
    width: '100%',
    height: 64,
    backgroundColor: COLORS.lightGray,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: 16,
    paddingTop: 15,
    paddingLeft: 20,
    paddingBottom: 15,
    paddingRight: 20,
    justifyContent: 'center',
  },
  inputPlaceholder: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 16,
    color: COLORS.gray,
  },
  fileName: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 16,
    color: COLORS.textBlack,
  },
  iconPosition: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  info: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.darkGray,
    marginTop: 8,
  },
});

export default UploadDoc;
