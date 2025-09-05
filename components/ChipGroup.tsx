import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { COLORS, SPACES } from '../styles/Theme';
import CustomText from './CustomText';
import LinearGradient from 'react-native-linear-gradient';

interface ChipProps {
  data?: any;
  itemKey?: string;
  itemValue?: string;
  scrollable?: any;
  onSelect?: any;
  selected?: any;
}

const ChipGroup = ({ data, itemKey, itemValue, scrollable, onSelect, selected }: ChipProps) => {
  const [selectedValue, setSelectedValue] = useState(selected || null);

  useEffect(() => {
    if (selected) {
      setSelectedValue(() => selected);
    }
  }, [selected]);

  const handleSelect = (value: any) => {
    setSelectedValue(() => value);
    onSelect(value);
  };

  if (scrollable) {
    return (
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
          {data &&
            data.map((item: any, index: number) => {
              const isActive = selectedValue === item[itemValue || ''];
              if (isActive) {
                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      SPACES['mRight-8'],
                      data.length - 1 === index && SPACES['mRight-32'],
                    ]}
                    onPress={() => handleSelect(item[itemValue || ''])}>
                    <LinearGradient
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      colors={[COLORS.pink, COLORS.peach]}
                      style={styles.gradientContainer}>
                      <View style={styles.gradientInner}>
                        <CustomText style={styles.tagTitleActive}>{item[itemKey || '']}</CustomText>
                      </View>
                    </LinearGradient>
                  </TouchableOpacity>
                );
              }
              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.tag,
                    SPACES['mRight-8'],
                    data.length - 1 === index && SPACES['mRight-32'],
                  ]}
                  onPress={() => handleSelect(item[itemValue || ''])}>
                  <CustomText style={styles.tagTitle}>{item[itemKey || '']}</CustomText>
                </TouchableOpacity>
              );
            })}
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.col}>
      {data &&
        data.map((item: any, index: number) => {
          const isActive = selectedValue === item[itemValue || ''];
          if (isActive) {
            return (
              <TouchableOpacity
                key={index}
                style={[
                  SPACES['mBottom-16'],
                  data.length - 1 === index && SPACES['mBottom-0'],
                ]}
                onPress={() => handleSelect(item[itemValue || ''])}>
                <LinearGradient
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  colors={[COLORS.pink, COLORS.peach]}
                  style={styles.gradientContainer}>
                  <View style={styles.gradientInner}>
                    <CustomText style={styles.tagTitleActive}>{item[itemKey || '']}</CustomText>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            );
          }
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.tag,
                SPACES['mBottom-16'],
                data.length - 1 === index && SPACES['mBottom-0'],
              ]}
              onPress={() => handleSelect(item[itemValue || ''])}>
              <CustomText style={styles.tagTitle}>{item[itemKey || '']}</CustomText>
            </TouchableOpacity>
          );
        })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    flexDirection: 'row',
  },
  col: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  tag: {
    backgroundColor: COLORS.white,
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: COLORS.gray,
  },
  tagTitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    lineHeight: 16,
    color: COLORS.gray,
  },
  tagTitleActive: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    lineHeight: 16,
    color: COLORS.black,
  },
  gradientContainer: {
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    width: 100,
    height: 30,
  },
  gradientInner: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    width: 96,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ChipGroup;
