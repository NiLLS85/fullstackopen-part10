import { View, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

import TextInput from './TextInput';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
  search: {
    backgroundColor: theme.colors.itemBackground,
    marginBottom: 10,
  },
  picker: {
    backgroundColor: theme.colors.itemBackground,
  },
});

export const orderOptions = {
  latest: {
    label: 'Latest repositories',
    variables: { orderBy: 'CREATED_AT', orderDirection: 'DESC' },
  },
  highest: {
    label: 'Highest rated repositories',
    variables: { orderBy: 'RATING_AVERAGE', orderDirection: 'DESC' },
  },
  lowest: {
    label: 'Lowest rated repositories',
    variables: { orderBy: 'RATING_AVERAGE', orderDirection: 'ASC' },
  },
};

const RepositoryListHeader = ({
  order,
  onOrderChange,
  searchKeyword,
  onSearchKeywordChange,
}) => (
  <View style={styles.container}>
    <TextInput
      style={styles.search}
      placeholder="Search"
      value={searchKeyword}
      onChangeText={onSearchKeywordChange}
      autoCapitalize="none"
    />
    <Picker
      style={styles.picker}
      selectedValue={order}
      onValueChange={(value) => onOrderChange(value)}
      testID="orderPicker"
    >
      {Object.entries(orderOptions).map(([value, { label }]) => (
        <Picker.Item key={value} label={label} value={value} />
      ))}
    </Picker>
  </View>
);

export default RepositoryListHeader;
