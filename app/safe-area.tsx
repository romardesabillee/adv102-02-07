import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Index() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flex: 1,
        paddingTop: insets.top
      }}>
      <Text style={{ fontSize: 30, fontFamily: 'Inter_500Medium' }}>
        Edit app/index.tsx to edit this screen.
      </Text>
    </View>
  );
}
