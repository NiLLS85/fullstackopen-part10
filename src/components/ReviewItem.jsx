import { View, StyleSheet } from 'react-native';

import Text from './Text';
import theme from '../theme';
import formatDate from '../utils/formatDate';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.itemBackground,
    padding: 15,
  },
  row: {
    flexDirection: 'row',
  },
  rating: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  content: {
    flexGrow: 1,
    flexShrink: 1,
  },
  date: {
    marginVertical: 4,
  },
});

// title: nombre del usuario (vista del repositorio) o del repositorio (mis reseñas)
const ReviewItem = ({ review, title, children }) => (
  <View testID="reviewItem" style={styles.container}>
    <View style={styles.row}>
      <View style={styles.rating}>
        <Text color="primary" fontWeight="bold" fontSize="subheading">
          {review.rating}
        </Text>
      </View>
      <View style={styles.content}>
        <Text fontWeight="bold" fontSize="subheading">
          {title ?? review.user.username}
        </Text>
        <Text color="textSecondary" style={styles.date}>
          {formatDate(review.createdAt)}
        </Text>
        {review.text ? <Text>{review.text}</Text> : null}
      </View>
    </View>
    {children}
  </View>
);

export default ReviewItem;
