import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { articleLittleImg, articles } from '@/constants/data';
import { useRouter } from 'expo-router';
import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function TabArticlesScreen() {
  const router = useRouter();
  
  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.safeContainer}>
        <ThemedText style={styles.header} type="title">Articles</ThemedText> 
        <FlatList
          data={articles}
          keyExtractor={(list) => list.id!.toString() }
          contentContainerStyle={{ gap: 8 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => router.push(`/(tabs)/articles/${item.id}`)}
              style={styles.card}
            >
              <ThemedView style={styles.imgCover}>
                <Image source={articleLittleImg[item.img]} width={64} height={64} />
              </ThemedView>
              <ThemedView style={styles.info}>
                <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
                <ThemedText numberOfLines={2} style={styles.text}>{item.shortdesc}</ThemedText>
              </ThemedView>
            </TouchableOpacity>
          )}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
		flex: 1,
  },
  safeContainer: {
    flex: 1,
		paddingHorizontal: 16,
  },
  header: {
    marginBottom: 30,
    color: 'rgba(248, 248, 248, 1)',
    textAlign: 'center'
  },

  card: {
    backgroundColor: 'rgba(252, 242, 71, 1)',
    padding: 12,
    gap: 8,
    flexDirection: 'row',
    borderRadius: 12
  },
  imgCover: {
    backgroundColor: 'transparent',
    width: 64,
    height: 64,
    borderRadius: 64,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center'
  },
  info: {
    backgroundColor: 'transparent',
    gap: 4,
    justifyContent: 'center'
  },
  text: {
    color: 'rgba(44, 44, 44, 0.74)'
  }
});
