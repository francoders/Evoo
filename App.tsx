import React from 'react'
import { StyleSheet } from 'react-native'
import { Provider } from 'react-redux';
import 'react-native-gesture-handler';
import TabNavigation from './src/navigation/TabNavigation/TabNavigation';
import { store } from './src/store/store';
import { NavigationContainer } from '@react-navigation/native';

const App = () => {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <TabNavigation />
      </NavigationContainer>
    </Provider>

  );
};

export default App

const styles = StyleSheet.create({})