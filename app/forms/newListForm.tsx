import { HeaderComponent } from '@/components/HeaderComponent';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { ListType } from '@/constants/types';
import { getLists, saveList } from '@/hooks/store';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
	Keyboard,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	StyleSheet,
	TextInput,
	TouchableOpacity,
	TouchableWithoutFeedback
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NewListFormScreen() {
	const { id } = useLocalSearchParams();
	const router = useRouter();
	const [inputText, setInputText] = useState('');

	useEffect(() => {
		const loadLists = async () => {
		  	const lists = await getLists();
	
		  	if (lists) {
				const list = lists.find((item) => item.id === Number(id));
				if (list) {
					setInputText(`${list.title}\n${list.text.join('\n')}`);
				}
			}
		};
	
		loadLists();
	}, [])
	
	const parseInput = (text: string): ListType => {
		const lines = text.split('\n');

		const title = lines[0] || '';
		const items = lines.slice(1).filter(line => {
			const trimmed = line.trim();
			return trimmed !== '•' && trimmed !== '• ' && trimmed.length > 1;
		});

		const cleanedItems = items.map(line => line.replace(/^•\s*/, ''));

		return {
			title,
			text: cleanedItems,
		};
	};

	const handleCreateNewList = async () => {
		const list = {id: id ? Number(id) : undefined , ...parseInput(inputText)};

		if (list.title.trim() !== '') {
			await saveList(list);
			router.push('/(tabs)/lists');
		}
	};

  	return (
		<SafeAreaView style={styles.container}>
			<TouchableWithoutFeedback onPress={Keyboard.dismiss}>
				<KeyboardAvoidingView
					style={styles.avoidingView}
					behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
					keyboardVerticalOffset={10}
				>
					<HeaderComponent title="Lists" isIconActive={true} />

					<ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
						<ThemedView style={styles.inputCover}>
							<TextInput
								style={styles.input}
								value={inputText}
								onChangeText={(text) => {
									const lines = text.split('\n');

									const formatted = lines.map((line, index) => {
										if (index === 0) return line;

										if (line.startsWith('• ')) return line;
										return `• ${line}`;
									});

									setInputText(formatted.join('\n'));
								}}
								placeholder="Type here..."
								multiline
								autoFocus
								textAlignVertical="top"
							/>
							<ThemedView style={styles.btns}>
								<TouchableOpacity
									style={styles.cancelBtn}
									onPress={() => router.back()}
								>
									<ThemedText type="defaultSemiBold" style={styles.cancelBtnText}>Cancel</ThemedText>
								</TouchableOpacity>

								<TouchableOpacity
									style={styles.createBtn}
									onPress={handleCreateNewList}
								>
									<ThemedText type="defaultSemiBold" style={styles.createBtnText}>Create list</ThemedText>
								</TouchableOpacity>
							</ThemedView>
						</ThemedView>
					</ScrollView>
				</KeyboardAvoidingView>
			</TouchableWithoutFeedback>
		</SafeAreaView>
  	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	safeContainer: {
		flex: 1,
		paddingHorizontal: 16,
		flexGrow: 1,
	},

	inputCover: {
		gap: 12,
		marginTop: 8,
		borderRadius: 12,
		padding: 12,
		color: 'rgba(157, 159, 160, 1)',
		backgroundColor: 'rgba(246, 247, 250, 1)',
		flex: 1,
		flexGrow: 1,
	},

	input: {
		flex: 1,
	},
	
	btns: {
		gap: 4,
		flexDirection: 'row',
		backgroundColor: 'transparent',
		marginTop: 'auto'
	},
	cancelBtn: {
		flex: 1,
		borderRadius: 32,
		borderWidth: 1,
		borderColor: 'rgba(41, 45, 50, 1)',
		paddingVertical: 12
	},
	cancelBtnText: {
		textAlign: 'center',
		lineHeight: 21
	},
	createBtn: {
		flex: 1,
		borderRadius: 32,
		borderWidth: 1,
		backgroundColor: 'rgba(244, 238, 82, 1)',
		borderColor: 'rgba(230, 225, 104, 1)',
		paddingVertical: 12
	},
	createBtnText: {
		textAlign: 'center',
		lineHeight: 21
	},
	avoidingView: {
		flex: 1,
	},
	scrollContainer: {
		flexGrow: 1,
		justifyContent: 'space-between',
		padding: 16,
	}
});
