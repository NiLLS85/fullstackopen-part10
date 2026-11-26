import { View, StyleSheet } from 'react-native';
import { useFormik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-native';

import FormikTextInput from './FormikTextInput';
import Button from './Button';
import Text from './Text';
import theme from '../theme';
import useCreateReview from '../hooks/useCreateReview';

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
  ownerName: '',
  repositoryName: '',
  rating: '',
  text: '',
};

const validationSchema = yup.object().shape({
  ownerName: yup.string().required('Repository owner name is required'),
  repositoryName: yup.string().required('Repository name is required'),
  rating: yup
    .number()
    .typeError('Rating must be a number')
    .integer('Rating must be a whole number')
    .min(0, 'Rating must be between 0 and 100')
    .max(100, 'Rating must be between 0 and 100')
    .required('Rating is required'),
  text: yup.string(),
});

export const CreateReviewContainer = ({ onSubmit, errorMessage }) => {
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
        name="ownerName"
        placeholder="Repository owner name"
        autoCapitalize="none"
      />
      <FormikTextInput
        formik={formik}
        name="repositoryName"
        placeholder="Repository name"
        autoCapitalize="none"
      />
      <FormikTextInput
        formik={formik}
        name="rating"
        placeholder="Rating between 0 and 100"
        keyboardType="numeric"
      />
      <FormikTextInput
        formik={formik}
        name="text"
        placeholder="Review"
        multiline
      />
      <Button onPress={formik.handleSubmit}>Create a review</Button>
    </View>
  );
};

const CreateReview = () => {
  const [createReview, { error }] = useCreateReview();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      const review = await createReview(values);
      navigate(`/repositories/${review.repositoryId}`);
    } catch (e) {
      console.log(e.message);
    }
  };

  return (
    <CreateReviewContainer onSubmit={onSubmit} errorMessage={error?.message} />
  );
};

export default CreateReview;
