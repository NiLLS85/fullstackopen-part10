import { View, StyleSheet } from 'react-native';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-native';

import FormikTextInput from './FormikTextInput';
import Button from './Button';
import Text from './Text';
import theme from '../theme';
import useSignUp from '../hooks/useSignUp';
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
  passwordConfirmation: '',
};

const validationSchema = yup.object().shape({
  username: yup
    .string()
    .min(5, 'Username must be at least 5 characters')
    .max(30, 'Username must be at most 30 characters')
    .required('Username is required'),
  password: yup
    .string()
    .min(5, 'Password must be at least 5 characters')
    .max(50, 'Password must be at most 50 characters')
    .required('Password is required'),
  passwordConfirmation: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Password confirmation is required'),
});

export const SignUpContainer = ({ onSubmit, errorMessage }) => {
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
      <FormikTextInput
        formik={formik}
        name="passwordConfirmation"
        placeholder="Password confirmation"
        secureTextEntry
      />
      <Button onPress={formik.handleSubmit}>Sign up</Button>
    </View>
  );
};

const SignUp = () => {
  const [signUp, { error: signUpError }] = useSignUp();
  const [signIn, { error: signInError }] = useSignIn();
  const navigate = useNavigate();

  const onSubmit = async ({ username, password }) => {
    try {
      await signUp({ username, password });
      await signIn({ username, password });
      navigate('/');
    } catch (e) {
      console.log(e.message);
    }
  };

  const error = signUpError || signInError;

  return <SignUpContainer onSubmit={onSubmit} errorMessage={error?.message} />;
};

export default SignUp;
