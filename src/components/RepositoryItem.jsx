import { View, Image, StyleSheet } from 'react-native';
import * as Linking from 'expo-linking';

import Text from './Text';
import Button from './Button';
import theme from '../theme';
import formatCount from '../utils/formatCount';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.itemBackground,
    padding: 15,
  },
  topRow: {
    flexDirection: 'row',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 4,
    marginRight: 15,
  },
  info: {
    flexGrow: 1,
    flexShrink: 1,
  },
  description: {
    marginTop: 5,
  },
  language: {
    alignSelf: 'flex-start',
    marginTop: 8,
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
  },
  stat: {
    alignItems: 'center',
  },
  githubButton: {
    marginTop: 15,
  },
});

const Stat = ({ label, value }) => (
  <View style={styles.stat}>
    <Text fontWeight="bold">{formatCount(value)}</Text>
    <Text color="textSecondary">{label}</Text>
  </View>
);

const RepositoryItem = ({ repository, showGitHubButton = false }) => {
  const {
    fullName,
    description,
    language,
    forksCount,
    stargazersCount,
    ratingAverage,
    reviewCount,
    ownerAvatarUrl,
    url,
  } = repository;

  return (
    <View testID="repositoryItem" style={styles.container}>
      <View style={styles.topRow}>
        <Image style={styles.avatar} source={{ uri: ownerAvatarUrl }} />
        <View style={styles.info}>
          <Text fontWeight="bold" fontSize="subheading">
            {fullName}
          </Text>
          <Text color="textSecondary" style={styles.description}>
            {description}
          </Text>
          {language ? (
            <View style={styles.language}>
              <Text color="white">{language}</Text>
            </View>
          ) : null}
        </View>
      </View>
      <View style={styles.stats}>
        <Stat label="Stars" value={stargazersCount} />
        <Stat label="Forks" value={forksCount} />
        <Stat label="Reviews" value={reviewCount} />
        <Stat label="Rating" value={ratingAverage} />
      </View>
      {showGitHubButton && url ? (
        <Button style={styles.githubButton} onPress={() => Linking.openURL(url)}>
          Open in GitHub
        </Button>
      ) : null}
    </View>
  );
};

export default RepositoryItem;
