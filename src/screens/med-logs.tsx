import { colors } from "config/theme";
import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ScreenPrimative } from "shared/components/screen-primative";
import { useNavigation } from "@react-navigation/native";

export default function MedLogsScreen() {
  const navigation = useNavigation();

  return(
    <ScreenPrimative>
      <TouchableOpacity onPress={navigation.goBack}>
        <Ionicons name="arrow-back" size={36} color={colors.secondary} />
      </TouchableOpacity>
      <View>
        <Text>
          Hello World!
        </Text>
      </View>
    </ScreenPrimative>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    // justifyContent: 'center',
  },
  title: {
    color: colors.primary,
    fontSize: 44,
    fontWeight: 'bold',
  }
});
