import { HeaderComponent } from '@/components/HeaderComponent';
import { OopsArrowIcon } from '@/components/icons/OopsArrowIcon';
import { OopsIcon } from '@/components/icons/OopsIcon';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { ListType } from '@/constants/types';
import { getLists, removeList } from '@/hooks/store';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Dimensions,
  FlatList,
  StyleSheet,
  TouchableOpacity
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const screenWidth = Dimensions.get('window').width;
const cardWidth = (screenWidth - 16 * 2 - 12) / 2;

export default function TabListsScreen() {
  const router = useRouter();
  const [activeList, setActiveList] = useState<ListType | null>(null);
  const [lists, setLists] = useState<ListType[]>([])
  
  useEffect(() => {
    const loadLists = async () => {
        const data = await getLists();

        data && setLists(data);
    };
  
    loadLists();
  })

  const deleteList = (id: number) => {
    removeList(id);
    setActiveList(null);
  }
  
  return (
    <SafeAreaProvider style={styles.container}>
      <SafeAreaView style={styles.safeContainer}>
        <HeaderComponent title="Lists" link="/forms/newListForm"/>
        { activeList !== null && 
          <ThemedView>
            <ThemedView style={styles.activeCard}>
                <ThemedView style={styles.info}>
                  <ThemedText type="defaultSemiBold">{activeList.title}</ThemedText>
                  { activeList.text?.map((itemText, index) => 
                      <ThemedText key={index} style={styles.text}>• {itemText}</ThemedText>
                    )
                  }
                </ThemedView>
                <ThemedView style={styles.btns}>
                  <TouchableOpacity
                    onPress={() => deleteList(activeList.id!)}
                    style={styles.deleteBtn}
                  >
                    <ThemedText style={styles.deleteBtnText}>Delete</ThemedText>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.editBtn}
                    onPress={() => router.push({pathname:`/forms/newListForm`, params: {id: activeList.id}})}
                  >
                    <ThemedText style={styles.editBtnText}>Edit list</ThemedText>
                  </TouchableOpacity>
                </ThemedView>
            </ThemedView>
            <ThemedView style={styles.line}></ThemedView>
          </ThemedView>
        }
        { lists.length === 0 ?
          <ThemedView style={styles.oopsContent}>
            <ThemedView style={styles.oops}>
              <ThemedView style={styles.oopsArrow}>
                <OopsArrowIcon />
              </ThemedView>
              <OopsIcon />
              <ThemedText type="defaultSemiBold" style={styles.oopsTitle}>Oops</ThemedText>
              <ThemedText style={styles.oopsText}>It seems there’re no lists added yet. Once created you well see them here</ThemedText>
            </ThemedView>
          </ThemedView>
            : 
          <FlatList
            data={lists}
            keyExtractor={(list) => list.id!.toString() }
            numColumns={2}
            columnWrapperStyle={{ justifyContent: 'space-between', gap: 12 }}
            contentContainerStyle={{ paddingVertical: 12, gap: 12 }}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => setActiveList(item)}
                style={styles.card}
              >
                <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
                { item.text?.map((itemText, index) => 
                    <ThemedText key={index} style={styles.text}>• {itemText}</ThemedText>
                  )
                }
              </TouchableOpacity>
            )}
          />
        }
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

  oopsContent: {
    flex: 1,
    justifyContent: 'center',
  },
  oops: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative'
  },
  oopsArrow: {
    top: -170,
    alignSelf: 'flex-end',
    position: 'absolute',
    right: 35
  },
  oopsTitle: {
    color: '#FFF',
    marginTop: 16,
    marginBottom: 8
  },
  oopsText: {
    color: 'rgba(161, 161, 161, 0.74)',
    textAlign: 'center',
    maxWidth: 280
  },

  line: {
    height: 1,
    marginTop: 12,
    backgroundColor: 'rgba(44, 44, 44, 1)'
  },

  activeCard: {
    marginTop: 8,
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(253, 253, 253, 1)',
    gap: 12
  },
  card: {
    width: cardWidth,
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(252, 242, 71, 1)',
    gap: 4,
  },
  text: {
    color: 'rgba(44, 44, 44, 0.74)',
  },

  info: {
    backgroundColor: 'transparent',
    gap: 4
  },
  btns: {
    gap: 4,
    flexDirection: 'row',
    backgroundColor: 'transparent',
  },
  deleteBtn: {
    borderRadius: 32,
    borderWidth: 1,
    borderColor: 'rgba(41, 45, 50, 1)',
    paddingVertical: 8,
    paddingHorizontal: 24
  },
  deleteBtnText: {
    textAlign: 'center',
    lineHeight: 21
  },
  editBtn: {
    borderRadius: 32,
    borderWidth: 1,
    backgroundColor: 'rgba(244, 238, 82, 1)',
    borderColor: 'rgba(230, 225, 104, 1)',
    paddingVertical: 8,
    paddingHorizontal: 24
  },
  editBtnText: {
    textAlign: 'center',
    lineHeight: 21
  }
});
