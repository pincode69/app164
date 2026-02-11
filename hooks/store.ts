import { GoalType, ListType, NoteType } from '@/constants/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { format } from 'date-fns';

const NOTES = 'notes';
const LISTS = 'lists';
const GOALS = 'goals';

export const getNotes = async (): Promise<NoteType[] | null> => {
  try {
    const json = await AsyncStorage.getItem(NOTES);
    return json ? JSON.parse(json) : null;
  } catch (error) {
    console.error('Error loading default notes:', error);
    return null;
  }
};

export const removeNote = async (id: number): Promise<void> => {
  try {
    const existing = await AsyncStorage.getItem(NOTES);
    const notes = existing ? JSON.parse(existing) : [];

    const noteID = notes.findIndex((item: NoteType) => item.id === id);
    if (noteID !== -1) {
        notes.splice(noteID, 1);
    }
    
    await AsyncStorage.setItem(NOTES, JSON.stringify(notes));
  } catch (error) {
    console.error('Error saving default notes:', error);
  }
};


export const saveNote = async (note: NoteType): Promise<void> => {
  try {

    const existing = await AsyncStorage.getItem(NOTES);
    const notes = existing ? JSON.parse(existing) : [];

    if (note.id) {
        const oldNoteID = notes.findIndex((item: NoteType) => item.id === note.id);
        if (oldNoteID !== -1) {
            notes[oldNoteID] = { ...notes[oldNoteID], ...note };
        }
    } else {
        const noteWithID = {
            ...note,
            id: Date.now()
        }
        notes.push(noteWithID);
    }
    
    await AsyncStorage.setItem(NOTES, JSON.stringify(notes));
  } catch (error) {
    console.error('Error saving default notes:', error);
  }
};

export const getLists = async (): Promise<ListType[] | null> => {
  try {
    const json = await AsyncStorage.getItem(LISTS);
    return json ? JSON.parse(json) : null;
  } catch (error) {
    console.error('Error loading default lists:', error);
    return null;
  }
};

export const saveList = async (list: ListType): Promise<void> => {
    try {
        const existing = await AsyncStorage.getItem(LISTS);
        const lists = existing ? JSON.parse(existing) : [];

        if (list.id) {
            const oldListID = lists.findIndex((item: ListType) => item.id === list.id);
            if (oldListID !== -1) {
                lists[oldListID] = { ...lists[oldListID], ...list };
            }
        } else {
            const listWithID = {
                ...list,
                id: Date.now()
            }
            lists.push(listWithID);
        }
        
        await AsyncStorage.setItem(LISTS, JSON.stringify(lists));
    } catch (error) {
        console.error('Error saving default lists:', error);
    }
};

export const removeList = async (id: number): Promise<void> => {
    try {
        const existing = await AsyncStorage.getItem(LISTS);
        const lists = existing ? JSON.parse(existing) : [];

        const listID = lists.findIndex((item: ListType) => item.id === id);
        if (listID !== -1) {
            lists.splice(listID, 1);
        }
        
        await AsyncStorage.setItem(LISTS, JSON.stringify(lists));
    } catch (error) {
        console.error('Error saving default lists:', error);
    }
};

export const getGoals = async (): Promise<GoalType[] | null> => {
  try {
    const json = await AsyncStorage.getItem(GOALS);
    return json ? JSON.parse(json) : null;
  } catch (error) {
    console.error('Error loading default goals:', error);
    return null;
  }
};

export const saveGoal = async (goal: GoalType): Promise<void> => {
    try {
        const existing = await AsyncStorage.getItem(GOALS);
        const goals = existing ? JSON.parse(existing) : [];

        if (goal.id) {
            const oldGoalID = goals.findIndex((item: GoalType) => item.id === goal.id);
            if (oldGoalID !== -1) {
                goals[oldGoalID] = { ...goals[oldGoalID], ...goal };
            }
        } else {
            const goalWithID = {
                ...goal,
                id: Date.now()
            }
            goals.push(goalWithID);
        }

        await AsyncStorage.setItem(GOALS, JSON.stringify(goals));
    } catch (error) {
        console.error('Error saving default goals:', error);
    }
};

export const removeGoal = async (id: number): Promise<void> => {
    try {
        const existing = await AsyncStorage.getItem(GOALS);
        const goals = existing ? JSON.parse(existing) : [];

        const goalID = goals.findIndex((item: GoalType) => item.id === id);
        if (goalID !== -1) {
            goals.splice(goalID, 1);
        }
        
        await AsyncStorage.setItem(GOALS, JSON.stringify(goals));
    } catch (error) {
        console.error('Error saving default goals:', error);
    }
};
