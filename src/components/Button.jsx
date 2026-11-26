import { Pressable, StyleSheet } from 'react-native';

import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    padding: 14,
    alignItems: 'center',
  },
  danger: {
    backgroundColor: theme.colors.error,
  },
});

const Button = ({ children, onPress, variant, style, ...props }) => (
  <Pressable
    style={[styles.button, variant === 'danger' && styles.danger, style]}
    onPress={onPress}
    {...props}
  >
    <Text color="white" fontWeight="bold" fontSize="subheading">
      {children}
    </Text>
  </Pressable>
);

export default Button;
