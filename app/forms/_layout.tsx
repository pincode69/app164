import { Stack } from 'expo-router';

export default function FormsLayout() {
	
  return (
    <Stack>
      <Stack.Screen name="newNoteForm" options={{ headerShown: false }}></Stack.Screen>
      <Stack.Screen name="newListForm" options={{ headerShown: false }}></Stack.Screen>
      <Stack.Screen name="newGoalForm" options={{ headerShown: false }}></Stack.Screen>
    </Stack>    
  );
}
