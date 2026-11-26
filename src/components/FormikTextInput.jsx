import { StyleSheet, View } from 'react-native';

import TextInput from './TextInput';
import Text from './Text';

const styles = StyleSheet.create({
  field: {
    marginBottom: 12,
  },
  errorText: {
    marginTop: 5,
  },
});

// formik es el objeto que devuelve useFormik
const FormikTextInput = ({ name, formik, ...props }) => {
  const showError = formik.touched[name] && formik.errors[name];

  return (
    <View style={styles.field}>
      <TextInput
        value={formik.values[name]}
        onChangeText={formik.handleChange(name)}
        onBlur={formik.handleBlur(name)}
        error={showError}
        {...props}
      />
      {showError ? (
        <Text color="error" style={styles.errorText}>
          {formik.errors[name]}
        </Text>
      ) : null}
    </View>
  );
};

export default FormikTextInput;
