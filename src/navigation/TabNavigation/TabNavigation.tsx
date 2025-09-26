/** --------------- React Libraries --------------- */
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, { ReduceMotion, useAnimatedStyle, useSharedValue, withSequence, withSpring } from 'react-native-reanimated';
/** --------------- React Navigation --------------- */
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
/** --------------- Components --------------- */
import DashboardScreen from '../../container/Dashboard/DashboardScreen';
import NutritionScreen from '../../container/Nutrition/NutritionScreen';
import GymScreen from '../../container/GYM/GymScreen';
import MenuScreen from '../../container/Menu/MenuScreen';
/** --------------- Assets --------------- */
import IconHome from '../../assets/icons/tab/home-solid.svg';
import IconHomeSelected from '../../assets/icons/tab/home-solid-selected.svg';
import IconLibrary from '../../assets/icons/tab/library-solid.svg';
import IconLibrarySelected from '../../assets/icons/tab/library-solid-selected.svg';
import IconCollection from '../../assets/icons/tab/group-solid.svg';
import IconCollectionSelected from '../../assets/icons/tab/group-solid-selected.svg';
import IconAccount from '../../assets/icons/tab/user-solid.svg';
import IconAccountSelected from '../../assets/icons/tab/user-solid-selected.svg';
import IconMenu from '../../assets/icons/tab/menu-solid.svg';
import IconMenuSelected from '../../assets/icons/tab/menu-solid-selected.svg';
import SemiCircle from '../../assets/icons/tab/semi-circle.svg';
import { COLOR_PRIMARY, WHITE } from '../../utilities/styles/colors';
import MenuTab from './components/MenuTab';
import { createDrawerNavigator } from '@react-navigation/drawer';
import React, { useState } from 'react';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

const TabNavigation = () => {
    const { width: SCREEN_WIDTH } = Dimensions.get('screen');
    const circlePosition = useSharedValue(0);
    const [showModal, setShowModal] = useState(false);

    const tabIcons = {
        Inicio: {
            icon: <IconHome />,
            selectedIcon: <IconHomeSelected />,
        },
        Gym: {
            icon: <IconLibrary />,
            selectedIcon: <IconLibrarySelected />,
        },
        Coleccion: {
            icon: <IconCollection />,
            selectedIcon: <IconCollectionSelected />,
        },
        Nutricion: {
            icon: <IconAccount />,
            selectedIcon: <IconAccountSelected />,
        },
        Menu: {
            icon: <IconMenu />,
            selectedIcon: <IconMenuSelected />,
        },
    };

    const circleStyle = useAnimatedStyle(() => {
        const tabWidth = SCREEN_WIDTH / 4;
        const circleDelta = tabWidth / 2 - 15;

        return {
            transform: [
                {
                    translateX: withSequence(
                        withSpring(circlePosition.value * tabWidth + circleDelta, {
                            mass: 9.6,
                            damping: 83,
                            stiffness: 385,
                            overshootClamping: false,
                            reduceMotion: ReduceMotion.System,
                        }),
                    ),
                },
            ],
        };
    });


    return (
        <Tab.Navigator
            initialRouteName="Inicio"
            screenOptions={() => ({
                headerShown: false,
            })}
            tabBar={({ state, navigation }) => (
                <View style={styles.container}>
                    <View style={styles.circleWrapper}>
                        <Animated.View style={circleStyle}>
                            <SemiCircle style={styles.semiCircle} />
                            <View style={styles.circleOrange} />
                        </Animated.View>
                    </View>

                    {state.routes.map((route, index) => {
                        const isFocused = state.index === index;
                        const label = route?.params?.tabBarLabel || route.name;


                        if (isFocused) {
                            circlePosition.value = state.index;
                        }

                        const onPress = (id: any) => {
                            const event = navigation.emit({
                                type: 'tabPress',
                                target: route.key,
                                canPreventDefault: true,
                            });

                            circlePosition.value = id;
                            if (!isFocused && !event.defaultPrevented) {
                                navigation.navigate(route.name);
                            }

                            console.log('->', id);

                            if (id === 4) {
                                setShowModal(!showModal);
                                navigation.goBack();
                            }
                        };
                        console.log('=====>', label)
                        return (
                            <MenuTab
                                key={route.key}
                                title={route.name}
                                iconName={
                                    isFocused
                                        ? tabIcons[route.name]?.selectedIcon
                                        : tabIcons[route.name]?.icon
                                }
                                onPress={onPress}
                                index={index}
                                focused={isFocused}
                                widthScreen={SCREEN_WIDTH}
                            />
                        );
                    })}
                </View>
            )}>
            <Tab.Screen
                name="Inicio"
                component={DashboardScreen}
                options={{ tabBarLabel: 'Hola' }}
            />
            <Tab.Screen name="Gym" component={GymScreen} />
            <Tab.Screen name="Nutricion" component={NutritionScreen} />

            <Tab.Screen name="Menu" component={MenuScreen} />

        </Tab.Navigator>
    );
};

export default TabNavigation;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: WHITE,
        shadowOpacity: 0.22,
        shadowRadius: 7.22,
        shadowColor: 'gray',
        height: 80, // modificarlo segun tamaño pantalla
    },

    circleWrapper: {
        position: 'absolute',
        top: -12,
        width: 30,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: -1,
        shadowOpacity: 0.05,
        shadowRadius: 2.3,
        shadowColor: 'gray',
        shadowOffset: { width: 0, height: -4 },
    },

    semiCircle: {
        width: 20,
        marginBottom: 10,
    },

    circleOrange: {
        position: 'absolute',
        top: 7,
        left: 37,
        width: 8,
        height: 8,
        borderRadius: 5,
        backgroundColor: COLOR_PRIMARY,
    },



});
