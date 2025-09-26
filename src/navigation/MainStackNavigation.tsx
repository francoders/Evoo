import { createStackNavigator } from '@react-navigation/stack';
import DashboardScreen from '../container/Dashboard/DashboardScreen';
import MenuScreen from '../container/Menu/MenuScreen';

const Stack = createStackNavigator();

export const MainStackNavigation = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="DashboardScreen" component={DashboardScreen} />
      <Stack.Screen name="Profile" component={MenuScreen} />
    </Stack.Navigator>
  );
}