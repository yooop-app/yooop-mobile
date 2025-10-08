import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { COLORS, SPACES } from '../styles/Theme';
import CustomText from './CustomText';
import { Layout } from '../styles';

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
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row} contentContainerStyle={Layout.flexGrow}>
        {data &&
          data.map((item: any, index: number) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.tag,
                selectedValue === item[itemValue || ''] && styles.tagActive,
                SPACES['mRight-8'],
                data.length - 1 === index && SPACES['mRight-20'],
              ]}
              onPress={() => handleSelect(item[itemValue || ''])}>
              <CustomText style={[styles.tagTitle, selectedValue === item[itemValue || ''] && styles.tagTitleActive]}>
                {item[itemKey || '']}
              </CustomText>
            </TouchableOpacity>
          ))}
      </ScrollView>
    );
  }

  return (
    <View style={styles.col}>
      {data &&
        data.map((item: any, index: number) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.tag,
              selectedValue === item[itemValue || ''] && styles.tagActive,
              SPACES['mBottom-16'],
              data.length - 1 === index && SPACES['mBottom-0'],
            ]}
            onPress={() => handleSelect(item[itemValue || ''])}>
            <CustomText style={[styles.tagTitle, selectedValue === item[itemValue || ''] && styles.tagTitleActive]}>
              {item[itemKey || '']}
            </CustomText>
          </TouchableOpacity>
        ))}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: 20,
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
  tagActive: {
    borderColor: COLORS.pink,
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
});

export default ChipGroup;
