import { HeaderComponent } from '@/components/HeaderComponent';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { NoteType } from '@/constants/types';
import { getNotes, saveNote } from '@/hooks/store';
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

export default function NewNoteFormScreen() {
	const { id } = useLocalSearchParams();
	const router = useRouter();
	const [inputText, setInputText] = useState('');

	useEffect(() => {
		const loadNotes = async () => {
		  	const notes = await getNotes();
	
		  	if (notes) {
				const note = notes.find((item) => item.id === Number(id))
				note && setInputText(`${note.title}\n${note.text}`);
		  	}
		};
	
		loadNotes();
	}, [])
	
	const parseInput = (text: string): NoteType => {
		const lines = text.split('\n');
		return {
			title: lines[0] || '',
			text: lines.slice(1).join('\n')
		};
	};

	const handleCreateNewNote = async () => {
		const note = {id: id ? Number(id) : undefined , ...parseInput(inputText)};

		if (note.title.trim() !== '') {
			await saveNote(note);
			router.push('/(tabs)');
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
					<HeaderComponent title="Notes" isIconActive={true} />

					<ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
						<ThemedView style={styles.inputCover}>
							<TextInput
								style={styles.input}
								value={inputText}
								onChangeText={setInputText}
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
									onPress={handleCreateNewNote}
								>
									<ThemedText type="defaultSemiBold" style={styles.createBtnText}>Create note</ThemedText>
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
