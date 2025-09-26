/** --------------- React Libraries --------------- */
import React from 'react'
import { StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native'
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated'
/** --------------- Utilities --------------- */
import { COLOR_GRAY_TAB, COLOR_PRIMARY, COLOR_TAB_ACTIVE, WHITE } from '../../../utilities/styles/colors'

interface MenuTabProps {
    icon?: any,
    title: string,
    focused: boolean,
    onPress: (index: number) => void
    iconName: string,
    index: number,
    widthScreen: number
}

const MenuTab = ({ title, focused, iconName, onPress, index, widthScreen }: MenuTabProps) => {
    const tabWidth = widthScreen / 4
    const DURATION = 500;

    const backgroundSelectedStyle: ViewStyle = {
        width: 30,
        height: 30,
        padding: 7,
        alignItems: 'center',
        justifyContent: 'center',
    }

    const animatedStyles = useAnimatedStyle(() => {
        return {
            marginTop: 8,
            borderRadius: 25,
            backgroundColor: withTiming(focused ? COLOR_TAB_ACTIVE : WHITE, { duration: DURATION }),
        };
    });

    const textSelectedStyle: TextStyle = {
        color: focused ? COLOR_PRIMARY : COLOR_GRAY_TAB,
        fontSize: focused ? 11 : 10,
    }

    return (
        <TouchableOpacity key={index} style={[styles.bar, { width: tabWidth }]} activeOpacity={0.6} onPress={() => onPress(index)}>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                <Animated.View style={animatedStyles} >
                    <View style={[backgroundSelectedStyle]} >{iconName}</View>
                </Animated.View>
                <Text style={[styles.title, textSelectedStyle]}>{title}</Text>
            </View>
        </TouchableOpacity>
    )
}

export default MenuTab

const styles = StyleSheet.create({
    bar: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    content: {
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        fontSize: 11,
        color: 'black',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Verdana'
    },
})