import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import Config from 'react-native-config';
import { ActionButton, CustomText, FormInput } from '../components';
import { COLORS } from '../styles/Theme';
import { Layout } from '../styles';
import { FlatList } from 'react-native-gesture-handler';

type Prediction = {
  place_id: string;
  description: string;
  id: string;
};

const AutocompleteLocation = ({ onAdd }: { onAdd: (value: string) => void }) => {
  const controller = new AbortController();
  const isFirstRender = useRef(true);
  const [query, setQuery] = useState('');
  const [selectedValue, setSelectedValue] = useState('');
  const [predictions, setPredictions] = useState([]);
  const [isDataVisible, setIsDataVisible] = useState(false);

  useEffect(() => {
    if (!isFirstRender.current) {
      const timeoutId = setTimeout(async () => {
        setPredictions([]);
        try {
          const response = await axios.get(
            `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${query}&types=(cities)&language=en&key=${Config.GOOGLE_CLOUD_API}`,
            { signal: controller.signal }
          );
          setPredictions(() => response.data.predictions);
        } catch (error) {
          console.log(`Error fetching predictions - AutocompleteLocation.tsx:`, error);
        }
      }, 300);

      return () => clearTimeout(timeoutId);
    }

    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const handleSearch = (text: string) => {
    setQuery(text);
    setIsDataVisible(text ? true : false);
    isFirstRender.current = false;
  };

  const handleAdd = () => {
    setQuery('');
    setSelectedValue('');
    onAdd(selectedValue);
  };

  const handleSelect = (item: any) => {
    setQuery(item);
    setSelectedValue(item);
    setIsDataVisible(false);
  };

  return (
    <View style={styles.container}>
      <View>
        <FormInput placeholder="Search cities" value={query} onChangeText={handleSearch} />

        {isDataVisible && (
          <FlatList<Prediction>
            style={Layout.minH100}
            data={predictions}
            renderItem={({ item }) => (
              <TouchableOpacity key={item?.place_id} style={styles.itemContainer} onPress={() => handleSelect(item.description)}>
                <CustomText style={styles.itemTitle}>{item.description}</CustomText>
              </TouchableOpacity>
            )}
            keyExtractor={item => item.id}
          />
        )}
      </View>
      <View>
        <ActionButton disabled={!selectedValue} title="Add" onPress={() => handleAdd()} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  itemContainer: {
    marginLeft: 16,
    marginRight: 16,
    marginBottom: 18,
  },
  itemTitle: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 16,
    color: COLORS.black,
  },
});

export default AutocompleteLocation;
