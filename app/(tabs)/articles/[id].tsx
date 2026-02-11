import { ArrowBackIcon } from '@/components/icons/ArrowBackIcon';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { articleImg, articles, descArticles } from '@/constants/data';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function TabArticlesScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const article = articles.find((item) => item.id === Number(id))
  const desc = descArticles.find((item) => item.id === article?.id);

  if(!article || !desc) {
    return (
      <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.safeContainer}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.header}
        >
          <ThemedText type="title" style={styles.title}>There is no article</ThemedText>
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaProvider>
    )
  }
  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.safeContainer}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.header}
        >
          <ArrowBackIcon />
          <ThemedText numberOfLines={1} type="title" style={styles.title}>{article.title}</ThemedText>
        </TouchableOpacity>
        <ScrollView>
          <ThemedView style={styles.imgCover}>
            <Image source={articleImg[article.img]} style={styles.img}/>
          </ThemedView>
          <ThemedText type="title" style={styles.titleText}>{article.title}</ThemedText>
          <ThemedView style={styles.line}></ThemedView>
          {
            desc.content.map((item, index) => (
              <ThemedView key={index} style={styles.paragraph}>
                {item.subtitle && <ThemedText style={styles.subtitle} type="defaultSemiBold">{item.subtitle}</ThemedText>}
                <ThemedText style={styles.text}>{item.text}</ThemedText>
              </ThemedView>
            ))
          }
          <ThemedText style={styles.date}>{article.date}</ThemedText>
        </ScrollView>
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
  },
  header: {
    height: 38,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  title: {
    color: 'rgba(248, 248, 248, 1)'
  },

  imgCover: {
    position: 'relative',
    width: '100%',
    height: 250,
    backgroundColor: 'pink',
    overflow: 'hidden',
    marginBottom: 16
  },
  img: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  titleText: {
    color: 'rgba(248, 248, 248, 1)',
    paddingHorizontal: 16
  },
  line: {
    marginTop: 16,
    marginBottom: 12,
    marginHorizontal: 16,
    height: 1,
    backgroundColor: 'rgba(44, 44, 44, 1)',
  },
  paragraph: {
    paddingVertical: 12,
    paddingHorizontal: 16
  },
  subtitle: {
    color: 'rgba(248, 248, 248, 1)',
    marginBottom: 8
  },
  text: {
    color: 'rgba(161, 161, 161, 0.74)'
  },
  date: {
    textAlign: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    color: 'rgba(248, 248, 248, 1)'
  }
});
