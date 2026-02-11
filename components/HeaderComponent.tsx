import { useRouter } from "expo-router";
import { StyleSheet, TouchableOpacity } from "react-native";
import { ThemedText } from "./ThemedText";
import { ThemedView } from "./ThemedView";
import { PlusIcon } from "./icons/PlusIcon";

type Props = {
    title? : string;
    isIconActive?: boolean;
    link?: "/forms/newNoteForm" | "/forms/newListForm" | "/forms/newGoalForm";
}

export function HeaderComponent({title = "", isIconActive = false, link="/forms/newNoteForm"}: Props) {

    const router = useRouter();

    return (
        <ThemedView style={styles.header}>
            <ThemedText type="title" style={styles.title}>{title}</ThemedText>
            <TouchableOpacity
                style={styles.icon}
                onPress={() => {router.push(link)}}
            >
                <PlusIcon isActive={isIconActive} />
            </TouchableOpacity>
        </ThemedView>
    )
}

const styles = StyleSheet.create({
    header: {
        paddingVertical: 6,
        paddingHorizontal: 16,
        position: 'relative'
    },
    title: {
        textAlign: 'center',
        color: 'rgba(248, 248, 248, 1)'
    },
    icon: {
        position: 'absolute',
        right: 0,
        top: 7
    }
});