import { View, StyleSheet } from 'react-native';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-native';

import FormikTextInput from './FormikTextInput';
import Button from './Button';
import Text from './Text';
import theme from '../theme';
import useSignIn from '../hooks/useSignIn';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.itemBackground,
    padding: 15,
  },
  error: {
    marginBottom: 12,
  },
});

const initialValues = {
  username: '',
  password: '',
};

const validationSchema = yup.object().shape({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required'),
});

// Parte sin Apollo ni almacenamiento, para poder probarla
export const SignInContainer = ({ onSubmit, errorMessage }) => {
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  return (
    <View style={styles.container}>
      {errorMessage ? (
        <Text color="error" style={styles.error}>
          {errorMessage}
        </Text>
      ) : null}
      <FormikTextInput
        formik={formik}
        name="username"
        placeholder="Username"
        autoCapitalize="none"
      />
      <FormikTextInput
        formik={formik}
        name="password"
        placeholder="Password"
        secureTextEntry
      />
      <Button onPress={formik.handleSubmit}>Sign in</Button>
    </View>
  );
};

const SignIn = () => {
  const [signIn, { error }] = useSignIn();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    const { username, password } = values;

    try {
      await signIn({ username, password });
      navigate('/');
    } catch (e) {
      console.log(e.message);
    }
  };

  return <SignInContainer onSubmit={onSubmit} errorMessage={error?.message} />;
};

export default SignIn;
