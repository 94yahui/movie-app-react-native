import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import IndexScreen from "../screens/IndexScreen";
import SearchScreen from "../screens/SearchScreen";
import TVShowScreen from "../screens/TVShowScreen";

const Tab = createMaterialTopTabNavigator()

const MyTabs = ()=>{
    return(
        <Tab.Navigator>
            <Tab.Screen name="Movies" component={IndexScreen} />
            <Tab.Screen name="Search Results" component={SearchScreen} />
            <Tab.Screen name="TV Shows" component={TVShowScreen} />
        </Tab.Navigator>
    )
}

export default MyTabs;