import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Button } from "@react-navigation/elements";

export default props => {

    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <Text style={styles.txtFonte}>Menu</Text>
            <Button onPress={() => navigation.push('Menu')}>Ir para o Menu</Button>
            <Button onPress={() => navigation.goBack()}>Voltar</Button>
            <Button onPress={() => navigation.popTo("Login")}>Voltar para o Login</Button>
            <Button onPress={() => navigation.popToTop('Splash')}>Retorna para o Splash</Button>
            <Button onPress={() => navigation.setOptions({title:"Updated!"})}>Update</Button>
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