import React, { JSX, useEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { COLORS } from '../styles/Theme';
import DateTimePicker, { CalendarComponents, DateType, useDefaultStyles } from 'react-native-ui-datepicker';
import prev from '../assets/images/arrow_left.png';
import next from '../assets/images/arrow_left.png';
import CustomText from './CustomText';
import Button from './Button';

interface DatePickerProps {
  label?: string;
  timePicker?: boolean;
  selected?: any;
  minDate?: any;
  maxDate?: any;
  onSubmit: (date: DateType) => void;
}

const DatePicker = ({ label, timePicker, selected, minDate, maxDate, onSubmit }: DatePickerProps): JSX.Element => {
  const defaultStyles = useDefaultStyles();
  const [selectedDate, setSelectedDate] = useState<DateType>();

  useEffect(() => {
    if (selected) {
      setSelectedDate(new Date(selected));
    } else {
      setSelectedDate(undefined);
    }
  }, [selected]);

  const components: CalendarComponents = {
    IconPrev: <Image source={prev} style={styles.buttonArrowIcon} />,
    IconNext: <Image source={next} style={styles.buttonArrowIcon} />,
  };

  return (
    <>
      <View style={styles.container}>
        {label && <CustomText style={styles.label}>{label}</CustomText>}
        <DateTimePicker
          navigationPosition="around"
          mode="single"
          minDate={minDate}
          maxDate={maxDate}
          date={selectedDate}
          onChange={({ date }) => setSelectedDate(date)}
          weekdaysFormat="short"
          components={components}
          initialView={timePicker ? 'time' : 'day'}
          timePicker={timePicker}
          use12Hours={true}
          hideHeader={timePicker}
          disableMonthPicker={timePicker}
          disableYearPicker={timePicker}
          styles={{
            ...defaultStyles,
            header: styles.header,
            month_selector_label: styles.monthSelectorLabel,
            year_selector_label: styles.yearSelectorLabel,
            button_prev: styles.buttonPrev,
            button_next: styles.buttonNext,
            weekdays: styles.weekdays,
            weekday_label: styles.weekdayLabel,
            day: styles.day,
            day_label: styles.dayLabel,
            today: styles.today,
            today_label: styles.todayLabel,
            range_fill: styles.rangeFill,
            selected: styles.selected,
            selected_label: styles.selectedLabel,
            month: styles.month,
            month_label: styles.monthLabel,
            selected_month: styles.selectedMonth,
            selected_month_label: styles.selectedMonthLabel,
            year: styles.year,
            year_label: styles.yearLabel,
            active_year: styles.activeYear,
            active_year_label: styles.activeYearLabel,
            selected_year: styles.selectedYear,
            selected_year_label: styles.selectedYearLabel,
            range_start_label: styles.rangeStartLabel,
            range_end_label: styles.rangeEndLabel,
            range_middle_label: styles.rangeMidLabel,
          }}
        />
      </View>
      <Button title="Confirm" onPress={() => onSubmit(selectedDate)} />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 24,
  },
  label: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: COLORS.black,
    textAlign: 'center',
  },
  pickerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  pickerHeaderAction: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    color: COLORS.black,
  },
  pickerHeaderActionDisabled: {
    opacity: 0.4,
  },
  pickerSelectedLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 20,
    color: COLORS.black,
  },
  selectedDateContainer: {
    flex: 1,
  },
  selectedDateLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 10,
    color: COLORS.black,
    marginBottom: 4,
  },
  selectedDateInput: {
    borderWidth: 1,
    borderRadius: 4,
    borderColor: '#DFE4EA',
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedDateText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 14,
    color: COLORS.black,
  },
  header: {
    marginBottom: 24,
  },
  monthSelectorLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    color: COLORS.black,
  },
  yearSelectorLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    color: COLORS.black,
  },
  buttonArrowIcon: {
    width: 16,
    height: 16,
  },
  buttonNext: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 4,
    width: 30,
    height: 30,
    transform: [{ rotate: '180deg' }],
  },
  buttonPrev: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 4,
    width: 30,
    height: 30,
  },
  weekdays: {
    marginBottom: 10,
  },
  weekdayLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 14,
    color: COLORS.black,
  },
  day: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    width: 44,
    borderRadius: 24,
  },
  dayLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 14,
    color: COLORS.black,
  },
  today: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    height: 40,
    width: 44,
    borderRadius: 24,
  },
  todayLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    color: COLORS.black,
  },
  rangeFill: {
    backgroundColor: '#F3F4F6',
  },
  selected: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.black,
    height: 40,
    width: 44,
    borderRadius: 24,
  },
  selectedLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    color: COLORS.white,
  },
  month: {
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 6,
  },
  monthLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    color: COLORS.black,
  },
  selectedMonth: {
    backgroundColor: COLORS.black,
  },
  selectedMonthLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    color: COLORS.white,
  },
  year: {
    borderWidth: 1,
    borderColor: '#F3F4F6',
    borderRadius: 6,
  },
  yearLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    color: COLORS.black,
  },
  selectedYear: {
    backgroundColor: '#F3F4F6',
  },
  selectedYearLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    color: COLORS.black,
  },
  activeYear: {
    backgroundColor: COLORS.black,
  },
  activeYearLabel: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    color: COLORS.white,
  },
  tagContainer: {
    paddingTop: 24,
    paddingBottom: 24,
    paddingHorizontal: 16,
  },
  tag: {
    backgroundColor: 'transparent',
    paddingVertical: 4,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.black,
    marginRight: 8,
  },
  tagText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 12,
    color: COLORS.black,
  },
  tagLastIndex: {
    marginRight: 20,
  },
  tagActive: {
    backgroundColor: COLORS.black,
    borderColor: COLORS.black,
  },
  tagActiveText: {
    color: COLORS.white,
  },
  rangeStartLabel: {
    color: COLORS.white,
  },
  rangeEndLabel: {
    color: COLORS.white,
  },
  rangeMidLabel: {
    color: COLORS.black,
  },
});

export default DatePicker;
