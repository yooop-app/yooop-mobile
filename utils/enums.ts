export const MONTHS = [
  { label: 'January', value: '01' },
  { label: 'February', value: '02' },
  { label: 'March', value: '03' },
  { label: 'April', value: '04' },
  { label: 'May', value: '05' },
  { label: 'June', value: '06' },
  { label: 'July', value: '07' },
  { label: 'August', value: '08' },
  { label: 'September', value: '09' },
  { label: 'October', value: '10' },
  { label: 'November', value: '11' },
  { label: 'December', value: '12' },
];

const currentYear = new Date().getFullYear();

export const YEARS = Array.from({ length: 61 }, (_, index) => {
  const year = currentYear - index;
  return {
    label: year.toString(),
    value: year.toString(),
  };
});

export const findMonthByLabel = (label: string) => MONTHS.find(month => month.label === label) || null;
export const findMonthByValue = (value: string) => MONTHS.find(month => month.value === value) || null;
export const findYearByValue = (year: number) => YEARS.find(y => y.value === year.toString()) || null;
export const findYearByString = (yearString: string) => YEARS.find(y => y.value === yearString) || null;

export const Enums = {
  MONTHS,
  YEARS,
  findMonthByLabel,
  findMonthByValue,
  findYearByValue,
  findYearByString,
};
