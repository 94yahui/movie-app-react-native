import { createTheme, ThemeProvider } from '@rneui/themed';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Header from './src/components/layout/Header';
import SearchInput from './src/components/SearchInput';
import MovieInfo from './src/components/movies/MovieInfo';
import MyTabs from './src/components/layout/MyTabs';
import AppStack from './src/components/stacks/AppStack';


const theme = createTheme({
  lightColors: {
    primary: '#007aff'
  },
  darkColors: {
    primary: 'darkblue'
  },
  components: {
    Button: {
      raised: false,
      color: '#007aff',
      buttonStyle: {
        borderRadius: 5
      }
    }
  }
})
export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <SafeAreaProvider>
        {/* <Header /> */}
        <AppStack />
        {/* <MyTabs/> */}
        {/* <SearchInput /> */}
        {/* <MovieInfo/> */}
        <StatusBar style="auto" />
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
