import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StyleSheet, Text } from "react-native";
import Login from "./components/Login";
import Menu from "./components/Menu";
import Splash from "./components/Splash";
import { useNavigation } from "@react-navigation/native";
// import { Button } from "@react-navigation/elements";
import { Button } from '@rneui/themed';

const Stack = createNativeStackNavigator()

export default props =>{
    return(
        <SafeAreaView style={styles.container}>
            <NavigationContainer>
                <Stack.Navigator initialRouteName="Splash">
                    <Stack.Screen name="Splash" component={Splash}/>
                    <Stack.Screen name="Login" component={Login}/>
                    <Stack.Screen name="Menu" component={Menu} 
                    options={{title:"Home", 
                    headerStyle:{ backgroundColor:"#f4511e",
                  }, headerTintColor:"#fff", 
                  headerTitleStyle:{
                    fontWeight:"bold",
                    },
                    }}>
                    </Stack.Screen>
                </Stack.Navigator>
            </NavigationContainer>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
    }
})