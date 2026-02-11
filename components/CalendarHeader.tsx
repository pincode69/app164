import {
    StyleSheet,
    TouchableOpacity
} from 'react-native';
import { ThemedText } from './ThemedText';
import { ThemedView } from './ThemedView';
import { ArrowBottomIcon } from './icons/ArrowBottomIcon';

type Props = {
	date: Date;
    isMonthDropVisible: boolean;
    isYearDropVisible: boolean;
	handleChangeYear: (year: number) => void;
	handleChangeMonth: (monthIndex: number) => void;
    onShowYear: () => void;
	onShowMonth: () => void;
};

export const CalendarHeader = ({ 
	date,
    isMonthDropVisible,
    isYearDropVisible,
	onShowYear,
	onShowMonth
}: Props) => {
	const months = [
		'January', 'February', 'March', 'April', 'May', 'June',
		'July', 'August', 'September', 'October', 'November', 'December'
	];

	const currentYear = date.getFullYear();
    const currentMonthIndex = date.getMonth();

	return (
		<ThemedView style={styles.cover}>
			<ThemedView style={styles.row}>
				<TouchableOpacity
                    onPress={onShowYear}
                    style={[
                        styles.dropdown,
                        styles.dropdownYear,
                        isYearDropVisible && styles.openedDropdown
                    ]}
                >
					<ThemedText style={styles.dropdownText}>{currentYear}</ThemedText>
					<ArrowBottomIcon isActive={isYearDropVisible}/>
				</TouchableOpacity>

				<TouchableOpacity
                    onPress={onShowMonth}
                    style={[
                        styles.dropdown,
                        styles.dropdownMonth,
                        isMonthDropVisible && styles.openedDropdown
                    ]}
                >
					<ThemedText style={styles.dropdownText}>{months[currentMonthIndex]}</ThemedText>
					<ArrowBottomIcon isActive={isMonthDropVisible} />
				</TouchableOpacity>
			</ThemedView>
		</ThemedView>
	);
};

const styles = StyleSheet.create({
    cover: {
        width: '100%',
        backgroundColor: 'transparent',
        position: 'relative',
        paddingTop: 8
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: 'transparent',
    },
	dropdown: {
        backgroundColor: 'transparent',
		gap: 8,
        alignItems: 'center',
        justifyContent: 'space-between',
		borderRadius: 24,
        borderColor: 'rgba(41, 45, 50, 0.74)',
        borderWidth: 1,
		paddingVertical: 8,
        paddingHorizontal: 12,
        flexDirection: 'row',
	},
	dropdownText: {
        lineHeight: 19,
	},

    dropdownMonth: {
        width: 120
    },

    dropdownYear: {
        width: 80
    },
    openedDropdown: {
        borderBottomWidth: 0,
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0
    }
});
