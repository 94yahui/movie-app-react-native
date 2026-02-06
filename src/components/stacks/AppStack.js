import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MovieDetailsScreen from "../screens/MovieDetailsScreen";
import MyTabs from "../layout/MyTabs";

const Stack = createNativeStackNavigator()

const AppStack = () => {

    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen
                name="Movies App"
                component={MyTabs}
                options={{
                    title: 'Movies App',
                    headerStyle: {
                        backgroundColor: '#007aff'
                    },
                    headerTintColor: '#fff',
                }}
                />

                <Stack.Screen
                name="MovieDetails"
                component={MovieDetailsScreen}
                options={({route})=>({
                    title: route.params.title,
                    headerBackTitle: 'Back to List'
                })}
                />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default AppStack;