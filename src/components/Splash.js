import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { Button } from "@react-navigation/elements";

export default props => {

    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <Text style={styles.txtFonte}>Splash</Text>
            <Button onPress={() => navigation.navigate('Login')}>
                Ir para o Login</Button>
        </View>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    txtFonte: {
        fontSize: 30,
    },
})