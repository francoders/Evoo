import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Card = () => {
    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text>Ejercicios</Text>
            </View>
        </View>
    )
}

export default Card

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center'
    },

    card: {
        backgroundColor: 'green',
        width: '90%',
        height: 100,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center'
    }
})