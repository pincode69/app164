import { CalendarHeader } from '@/components/CalendarHeader';
import { HeaderComponent } from '@/components/HeaderComponent';
import { CalendarIcon } from '@/components/icons/CalendarIcon';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { getGoals, saveGoal } from '@/hooks/store';
import { format, setMonth, setYear } from 'date-fns';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
	Keyboard,
	KeyboardAvoidingView,
	Platform,
	Pressable,
	ScrollView,
	StyleSheet,
	TextInput,
	TouchableOpacity,
	TouchableWithoutFeedback
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { SafeAreaView } from 'react-native-safe-area-context';

const today = new Date().toISOString().split('T')[0];
const months = [
		'January', 'February', 'March', 'April', 'May', 'June',
		'July', 'August', 'September', 'October', 'November', 'December'
	];

export default function NewGoalFormScreen() {
	const { id } = useLocalSearchParams();
	const router = useRouter();
	const [inputTitle, setInputTitle] = useState('');
	const [inputText, setInputText] = useState('');
	const [inputStart, setInputStart] = useState(new Date());
	const [inputEnd, setInputEnd] = useState(new Date());
	const [showStartPicker, setShowStartPicker] = useState(false);
	const [showEndPicker, setShowEndPicker] = useState(false);
	const [showYearModal, setShowYearModal] = useState(false);
	const [showMonthModal, setShowMonthModal] = useState(false);

	const [currentDate, setCurrentDate] = useState(new Date());

	useEffect(() => {
		const loadGoals = async () => {
		  	const goals = await getGoals();
	
		  	if (goals) {
				const goal = goals.find((item) => item.id === Number(id));
				if (goal) {
					setInputTitle(goal.title);
					setInputText(goal.text);
					setInputStart(goal.startDate);
					setInputEnd(goal.endDate);
				}
			}
		};
	
		loadGoals();
	}, [])

	const handleCreateNewGoal = async () => {
		setShowStartPicker(false);
		setShowEndPicker(false);

		const goal = {
			id: id ? Number(id) : undefined,
			title: inputTitle,
			text: inputText,
			startDate: inputStart,
			endDate: inputEnd
		};

		await saveGoal(goal);
		router.push('/(tabs)/goals');
	};

	const openCalendarStart = () => {
		setShowStartPicker(!showStartPicker);
		setShowEndPicker(false);

		setShowMonthModal(false);
		setShowYearModal(false);
	}

	const openCalendarEnd = () => {
		setShowEndPicker(!showEndPicker);
		setShowStartPicker(false);

		setShowMonthModal(false);
		setShowYearModal(false);
	}

	const handleDate = (type: 'start' | 'end', day: any) => {
		const date = new Date(day.dateString);

		if (type === 'start') {
			setInputStart(date);
			setShowStartPicker(false);
		} else {
			setInputEnd(date);
			setShowEndPicker(false);
		}
	};

	const markedDates = [inputStart, inputEnd].reduce((acc, date) => {
		const dateString = format(new Date(date), 'yyyy-MM-dd');

		acc[dateString] = {
			customStyles: {
				container: {
					backgroundColor: 'rgba(16, 11, 45, 1)',
					borderRadius: 40,
				},
				text: {
					color: 'rgba(244, 244, 244, 1)',
					fontWeight: 'bold',
				},
			},
		};
		return acc;
	}, {} as Record<string, any>);

	const handleChangeYear = (newYear: number) => {
		const updated = setYear(currentDate, newYear);
		setShowYearModal(false);
		setCurrentDate(updated);
	};

	const handleChangeMonth = (monthIndex: number) => {
		const updated = setMonth(currentDate, monthIndex);
		setShowMonthModal(false);
		setCurrentDate(updated);
	};

  	return (
		<SafeAreaView style={styles.container}>
			<TouchableWithoutFeedback onPress={Keyboard.dismiss}>
				<KeyboardAvoidingView
					style={styles.avoidingView}
					behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
					keyboardVerticalOffset={10}
				>
					<HeaderComponent title="Goals" isIconActive={true} />

					<ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
						<ThemedView style={styles.inputCover}>
							<TextInput
								style={styles.input}
								value={inputTitle}
								onChangeText={(title) => {
									setInputTitle(title);
								}}
								placeholder="Title here..."
								multiline
								autoFocus
								textAlignVertical="top"
							/>
							<ThemedView style={styles.dateCover}>
								<ThemedView style={[styles.field]}>
									<ThemedText style={styles.label}>Start date</ThemedText>
									<TouchableOpacity style={[styles.date, showStartPicker && styles.dateActive]} onPress={openCalendarStart}>
										<ThemedText style={{color: 'rgba(157, 159, 160, 1)', lineHeight: 19}}>
											{inputStart ? format(inputStart, 'd MMM').toLowerCase() : 'dd/mm/yy'}
										</ThemedText>
										<CalendarIcon isActive={showStartPicker} />
									</TouchableOpacity>
								</ThemedView>
								<ThemedView style={[styles.field]}>
									<ThemedText style={styles.label}>End date</ThemedText>
									<TouchableOpacity style={[styles.date, showEndPicker && styles.dateActive]} onPress={openCalendarEnd}>
										<ThemedText style={{color: 'rgba(157, 159, 160, 1)', lineHeight: 19}}>
											{inputEnd ? format(inputEnd, 'd MMM').toLowerCase() : 'dd/mm/yy'}
										</ThemedText>
										<CalendarIcon isActive={showEndPicker} />
									</TouchableOpacity>
								</ThemedView>

								<ThemedView style={styles.calendarCover}>
									{
										(showStartPicker || showEndPicker) &&
											<Calendar
												key={format(currentDate, 'yyyy-MM-dd')}
												current={format(currentDate, 'yyyy-MM-dd')}
												renderHeader={() => (
													<CalendarHeader
														date={currentDate}
														isMonthDropVisible={showMonthModal}
														isYearDropVisible={showYearModal}
														handleChangeYear={handleChangeYear}
														handleChangeMonth={handleChangeMonth}
														onShowYear={() => setShowYearModal(true)}
														onShowMonth={() => setShowMonthModal(true)}
													/>
												)}
												markingType="custom"
												onDayPress={(date) => handleDate(showStartPicker ? 'start' : 'end', date)}
												markedDates={markedDates}
												minDate={today}
												theme={{
													calendarBackground: 'rgba(244, 238, 82, 1)',
													dayTextColor: 'rgba(16, 11, 45, 1)',
													monthTextColor: 'rgba(16, 11, 45, 1)',
													textDisabledColor: 'rgba(41, 45, 50, 0.74)',
													textMonthFontWeight: 'bold',
													todayTextColor: 'rgba(244, 244, 244, 1)',
													todayBackgroundColor: '#2c2b32',
													textDayFontSize: 12,
													textMonthFontSize: 12,
													textDayHeaderFontSize: 12,
													textSectionTitleColor: 'rgba(16, 11, 45, 1)',
													textDayStyle: {
														color: 'rgba(16, 11, 45, 1)',
														height: 40
													},
													selectedDayBackgroundColor: '#2c2b32',
													selectedDayTextColor: 'rgba(244, 244, 244, 1)',
													arrowColor: 'rgba(16, 11, 45, 1)',
												}}
												hideArrows={true}
												style={styles.calendar}
											/>
									}

									{showYearModal && (
										<ThemedView style={styles.dropdownYear}>
											{Array.from({ length: 10 }, (_, i) => i + 2025).reverse().map((year, index) => {

												const isSelected = year === currentDate.getFullYear();

												return (
													<Pressable
														key={index}
														style={[
															styles.dropdownItem,
															isSelected && styles.dropdownItemSelected,
															index === 0 && styles.firstItem,
                        									index === 9 && styles.lastItem
														]}
														onPress={() => { handleChangeYear(year) }}
													>
														<ThemedText
															style={[
																styles.dropdownItemText,
																isSelected && styles.dropdownTextSelected
															]}
														>
															{year}
														</ThemedText>
													</Pressable>
												);
											})}
										</ThemedView>
									)}

									{showMonthModal && (
										<ThemedView style={styles.dropdownMonth}>
											{months.map((month, index) => {
												const isSelected = index === currentDate.getMonth();

												return (
													<Pressable
														key={index}
														style={[
															styles.dropdownItem,
															isSelected && styles.dropdownItemSelected,
															index === 0 && styles.firstItem,
                        									index === months.length - 1 && styles.lastItem
														]}
														onPress={() => { handleChangeMonth(index) }}
													>
														<ThemedText
															style={[
																styles.dropdownItemText,
																isSelected && styles.dropdownTextSelected
															]}
														>
															{month}
														</ThemedText>
													</Pressable>
												);
											})}
										</ThemedView>
									)}
								</ThemedView>
								
							</ThemedView>
							<TextInput
								style={styles.input}
								value={inputText}
								onChangeText={(text) => {
									setInputText(text);
								}}
								placeholder="Description here..."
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
									onPress={handleCreateNewGoal}
								>
									<ThemedText type="defaultSemiBold" style={styles.createBtnText}>Create goal</ThemedText>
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
	},
	dateCover: {
		backgroundColor: 'transparent',
		flexDirection: 'row',
		gap: 12,
		position: 'relative'
	},
	field: {
		backgroundColor: 'transparent',
		flex: 1,
		gap: 2
	},
	label: {

	},
	date: {
		borderColor: 'rgba(44, 44, 44, 0.74)',
		borderWidth: 1,
		borderRadius: 12,
		paddingVertical: 8,
		paddingHorizontal: 16,
		flexDirection: 'row',
		justifyContent: 'space-between'
	},
	dateActive: {
		borderColor: 'rgba(230, 225, 104, 1)'
	},

	calendarCover: {
		position: 'absolute',
		top: 60,
		backgroundColor: 'transparent',
		zIndex: 10
	},
	calendar: {
		borderRadius: 16,
		width: 280,
		overflow: 'hidden',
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
	},

	dropdownYear: {
		position: 'absolute',
		top: 48,
		left: 15,
		backgroundColor: 'transparent',
		borderColor: 'rgba(41, 45, 50, 0.74)',
		borderWidth: 1,
		borderTopWidth: 0,
		borderBottomEndRadius: 24,
		borderBottomStartRadius: 24,
		width: 80
	},

	dropdownMonth: {
		position: 'absolute',
		top: 48,
		right: 15,
		backgroundColor: 'transparent',
		borderColor: 'rgba(41, 45, 50, 0.74)',
		borderWidth: 1,
		borderTopWidth: 0,
		borderBottomEndRadius: 24,
		borderBottomStartRadius: 24,
		width: 120
	},
	dropdownItem: {
		paddingHorizontal: 16,
		paddingVertical: 12,
		backgroundColor: '#f4f7fb',
        flexDirection: 'row',
        gap: 10,
	},
	dropdownItemSelected: {
		backgroundColor: 'rgba(244, 238, 82, 1)',
	},
	dropdownTextSelected: {
		color: '#100B2D',
		fontWeight: 'bold',
	},
    dropdownItemText: {
		fontSize: 14,
		color: '#100B2D',
	},

	firstItem: {
	},
  	lastItem: {
		borderBottomEndRadius: 24,
		borderBottomStartRadius: 24,
	},
});
