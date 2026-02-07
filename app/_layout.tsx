import { Inter_500Medium, Inter_900Black, useFonts } from '@expo-google-fonts/inter';
import { Stack } from "expo-router";
import { StatusBar } from 'expo-status-bar';
import { Text, View, useColorScheme } from "react-native";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const [loaded, error] = useFonts({
    Inter_900Black,
    Inter_500Medium,
  });

  if(error) {
    return (
      <View>
        <Text>Font cannot be loaded.</Text>
      </View>
    )
  }

  if(loaded) {
    return (
      <>
        <StatusBar style={colorScheme ?? 'light'} />
        <Stack>
          <Stack.Screen 
            name="index" 
            options={{ headerShown: false }}
          />
        </Stack>
      </>
    );
  }
}
