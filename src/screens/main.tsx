  import { Button, StyleSheet, Text, useWindowDimensions, View } from "react-native";
  import { ScreenPrimative } from "../shared/components/screen-primative";
  import { useSQLiteContext } from "expo-sqlite";
  import { useCallback, useState } from "react";
  import { colors, theme } from "../config/theme";
  import { StatusBar } from "expo-status-bar";
  import { Link, NavigationProp, RouteProp, useFocusEffect, useNavigation } from "@react-navigation/native";
  import * as Meds from '@features/meds/services/med-repository'
  import { MedType } from "@features/meds/types";
  import { MainStackNavProps } from "app/navigation";


  export default function MainScreen() {
    const window = useWindowDimensions();
    const db = useSQLiteContext();
    // const navigation = useNavigation<MainStackNavProps>();

    const [meds, setMeds] = useState([]);

    async function getMeds() {
      const medsData = await Meds.readAll(db)
      setMeds(medsData)
    }

    useFocusEffect(
      useCallback(() => {
        getMeds()
      }, [])
    )
    
    return(
      <ScreenPrimative>
        <View style={styles.container}>
          <Text style={styles.title}>Med Log</Text>
          {/* {meds.length === 0 ? 
            <></>  :
            meds.map((med: MedType) => {
              return(
                <View style={{ margin: window.height/12, width: window.width/1.25, height: window.height/8, ...theme.view_primary  }}>
                  <Text>{med.name}</Text>
                  <Text>{med.dosage}</Text>
                  <Text>{med.frequency}</Text>
                </View>
              )
            })
          } */}
          
            
          {/* <Text>Open up App.js to start working on your app!</Text> */}
          <View style={{ flexDirection: 'row', margin: 'auto', gap: (window.width/5)}}>
            {/* <Button color={colors.primary} title='Add New Meds' onPress={() => navigation.navigate( "New Med Screen")} />
            <Button color={colors.primary} title='View Med Logs' onPress={() => navigation.navigate("Med Logs Screen")}/> */}
          </View>
          {/* <StatusBar style="auto" /> */}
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
