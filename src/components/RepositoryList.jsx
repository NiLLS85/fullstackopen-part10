import React, { useState } from 'react';
import { FlatList, View, StyleSheet, Pressable } from 'react-native';
import { useNavigate } from 'react-router-native';
import { useDebounce } from 'use-debounce';

import RepositoryItem from './RepositoryItem';
import RepositoryListHeader, { orderOptions } from './RepositoryListHeader';
import useRepositories from '../hooks/useRepositories';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

// Componente de clase para que la cabecera (buscador) no se desmonte
// en cada pulsación y el campo no pierda el foco
export class RepositoryListContainer extends React.Component {
  renderHeader = () => {
    const { order, onOrderChange, searchKeyword, onSearchKeywordChange } =
      this.props;

    return (
      <RepositoryListHeader
        order={order}
        onOrderChange={onOrderChange}
        searchKeyword={searchKeyword}
        onSearchKeywordChange={onSearchKeywordChange}
      />
    );
  };

  render() {
    const { repositories, onEndReach, onPressRepository } = this.props;

    const repositoryNodes = repositories
      ? repositories.edges.map((edge) => edge.node)
      : [];

    return (
      <FlatList
        data={repositoryNodes}
        ItemSeparatorComponent={ItemSeparator}
        keyExtractor={({ id }) => id}
        renderItem={({ item }) => (
          <Pressable onPress={() => onPressRepository?.(item.id)}>
            <RepositoryItem repository={item} />
          </Pressable>
        )}
        ListHeaderComponent={this.renderHeader}
        onEndReached={onEndReach}
        onEndReachedThreshold={0.5}
      />
    );
  }
}

const RepositoryList = () => {
  const navigate = useNavigate();
  const [order, setOrder] = useState('latest');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [debouncedKeyword] = useDebounce(searchKeyword, 500);

  const { repositories, fetchMore } = useRepositories({
    first: 8,
    ...orderOptions[order].variables,
    searchKeyword: debouncedKeyword,
  });

  return (
    <RepositoryListContainer
      repositories={repositories}
      onEndReach={fetchMore}
      onPressRepository={(id) => navigate(`/repositories/${id}`)}
      order={order}
      onOrderChange={setOrder}
      searchKeyword={searchKeyword}
      onSearchKeywordChange={setSearchKeyword}
    />
  );
};

export default RepositoryList;
