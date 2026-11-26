import { FlatList, View, StyleSheet, Alert, Platform } from 'react-native';
import { useNavigate } from 'react-router-native';

import ReviewItem from './ReviewItem';
import Button from './Button';
import Text from './Text';
import useCurrentUser from '../hooks/useCurrentUser';
import useDeleteReview from '../hooks/useDeleteReview';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 15,
  },
  action: {
    flexGrow: 1,
    marginHorizontal: 5,
  },
  message: {
    padding: 15,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

// Alert.alert no abre nada en la versión web, allí se usa window.confirm
const confirmDelete = (onConfirm) => {
  const title = 'Delete review';
  const message = 'Are you sure you want to delete this review?';

  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n\n${message}`)) {
      onConfirm();
    }
    return;
  }

  Alert.alert(title, message, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: onConfirm },
  ]);
};

const MyReviews = () => {
  const navigate = useNavigate();
  const { currentUser, loading, refetch } = useCurrentUser(true);
  const [deleteReview] = useDeleteReview();

  if (!currentUser) {
    return (
      <Text style={styles.message}>
        {loading ? 'Loading...' : 'Sign in to see your reviews'}
      </Text>
    );
  }

  const reviews = currentUser.reviews.edges.map((edge) => edge.node);

  const handleDelete = (id) => {
    confirmDelete(async () => {
      await deleteReview(id);
      refetch();
    });
  };

  return (
    <FlatList
      data={reviews}
      keyExtractor={({ id }) => id}
      ItemSeparatorComponent={ItemSeparator}
      ListEmptyComponent={
        <Text style={styles.message}>You have not reviewed any repository yet</Text>
      }
      renderItem={({ item }) => (
        <ReviewItem review={item} title={item.repository.fullName}>
          <View style={styles.actions}>
            <Button
              style={styles.action}
              onPress={() => navigate(`/repositories/${item.repositoryId}`)}
            >
              View repository
            </Button>
            <Button
              style={styles.action}
              variant="danger"
              onPress={() => handleDelete(item.id)}
            >
              Delete review
            </Button>
          </View>
        </ReviewItem>
      )}
    />
  );
};

export default MyReviews;
