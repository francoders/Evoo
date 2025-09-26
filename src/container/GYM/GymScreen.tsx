import React, { useEffect } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import dayjs from 'dayjs';
import Card from './components/Card';

const GymScreen = () => {
    const today = dayjs().format('YYYY-MM-DD'); // Format the date
    console.log(today);

    return (
        <View>
            <Card />
        </View>
    )
}

export default GymScreen

const styles = StyleSheet.create({})