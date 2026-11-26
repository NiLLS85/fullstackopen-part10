import { Pressable, StyleSheet } from 'react-native';
import { Link } from 'react-router-native';

import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  tab: {
    paddingHorizontal: 15,
    paddingVertical: 20,
  },
  text: {
    color: theme.colors.appBarText,
  },
});

const AppBarTab = ({ children, to, onPress }) => {
  const content = (
    <Text fontWeight="bold" fontSize="subheading" style={styles.text}>
      {children}
    </Text>
  );

  if (to) {
    return (
      <Link to={to} style={styles.tab} underlayColor="transparent">
        {content}
      </Link>
    );
  }

  return (
    <Pressable style={styles.tab} onPress={onPress}>
      {content}
    </Pressable>
  );
};

export default AppBarTab;
