import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainScreen from "../screens/main";
import MedLogsScreen from "../screens/med-logs";
import NewMedScreen from "../screens/new-med";
import { NavigationContainer, NavigationProp } from "@react-navigation/native";


export type MainStackScreenParams = {
  "Main": undefined,
  "MedLogs": undefined,
  "NewMed": undefined

}

export type MainStackNavProps = NavigationProp<MainStackScreenParams, any>


export const Stack = createNativeStackNavigator()


export const MainStack = () => {
  return(
    <Stack.Navigator id="">
      <Stack.Screen component={MainScreen} name="Main"/>
      <Stack.Screen component={MedLogsScreen} name="MedLogs"/>
      <Stack.Screen component={NewMedScreen} name="NewMed"/>
    </Stack.Navigator>
    
  )
}




export default function Navigation() {
  return(
    <NavigationContainer>
      <MainStack />
    </NavigationContainer>
  )
}