import { View, StyleSheet, ScrollView } from "react-native";
import { Input, Text, Button } from "@rneui/themed";
import { Ionicons } from "@expo/vector-icons";
// import { Dropdown } from 'react-native-element-dropdown';
import BottomSheetDropdown from "./BottomSheetDropdown";
import { useState } from "react";
import MovieLists from "./movies/MovieLists";
const SearchInput = props => {

    const { navigation } = props
    const [input, setInput] = useState('');
    const [searchType, setSearchType] = useState('')
    const [confirmInput, setConfirmInput] = useState('');
    const [confirmSearchType, setConfirmSearchType] = useState('')
    const [inputStyle, setInputStyle] = useState({
        borderColor: '#007aff',
        borderWidth: 0
    })

    const [errorMessage, setErrorMessage] = useState('Please select a seach type')
    const [errorMessageColor, setErrorMessageColor] = useState('black')
    const [searchTypeStyle, setSearchTypeStyle] = useState({
        borderColor: 'none',
        borderWidth: 0
    })

    const [selectedLabel, setSelectedLabel] = useState('popular')

    const searchTypes = [
        { label: 'multi', value: 'multi' },
        { label: 'movie', value: 'movie' },
        { label: 'tv', value: 'tv' },
    ];

    console.log(input)
    console.log(searchType)

    const reset = () => {
        setInputStyle({
            borderColor: '#007aff',
            borderWidth: 0
        });

        setSearchTypeStyle({
            borderColor: 'none',
            borderWidth: 0
        });

        setErrorMessage('Please select a seach type')
        setErrorMessageColor('black')
    }

    const checkInput = (inputValue, searchTypeValue) => {
        reset();
        let hasError = false;

        if (inputValue.trim() === '') {
            setInputStyle({
                borderColor: 'red',
                borderWidth: 1
            });
            setErrorMessageColor('red');
            setErrorMessage('Movie/TV show name is required');
            hasError = true;
        }

        if (searchTypeValue === '') {
            setSearchTypeStyle({
                borderColor: 'red',
                borderWidth: 1
            });
            setErrorMessageColor('red');
            setErrorMessage('Search type is required');
            hasError = true;
        }

        if (inputValue.trim() === '' && searchTypeValue === '') {
            setErrorMessage('Movie/TV show name and search type are required');
            hasError = true;
        }

        return !hasError;
    };

    return (
        <View style={styles.searchContainer}>
            <Text>
                Search Movie/TV Show Name
            </Text>

            <Input
                leftIcon={<Ionicons name="search" size={20} color={'gray'} />}
                placeholder="i.e. James Bond, CSI"
                inputContainerStyle={{
                    // backgroundColor: '#eeeeee',
                    paddingHorizontal: 8,
                    // borderRadius: 10,
                    width: '100%',
                    // borderBottomWidth: 0,
                    borderColor: inputStyle.borderColor,
                    // borderWidth: inputStyle.borderWidth
                }}
                onChangeText={value => setInput(value)}

            />
            <Text>
                Choose Search Type
            </Text>
            <View style={styles.searchBtnContainer}>
                <View style={styles.movieOptions}>
                    <BottomSheetDropdown
                        options={searchTypes}
                        selectedLabel={searchType}
                        onSelect={setSearchType}
                        onSelectLabel={setSelectedLabel}
                    />
                </View>
                <Button
                    title='Search'
                    onPress={() => {
                        const isValid = checkInput(input, searchType);

                        if (isValid) {
                            setConfirmInput(input);
                            setConfirmSearchType(searchType);
                        }
                    }}
                    icon={<Ionicons
                        name="search"
                        size={20}
                        color={'white'}
                        style={{ marginRight: 5 }}
                    />
                    }
                />

            </View>
            <Text style={{ fontSize: 12, color: errorMessageColor }}>
                {errorMessage}
            </Text>
            <ScrollView style={{ marginBottom: 20}}>
                <MovieLists navigation={navigation} type='search' inputText={confirmInput} searchType={confirmSearchType} />
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    searchContainer: {
        width: '100%',
        padding: 10,
        flex: 1
    },
    searchBtnContainer: {
        display: 'flex',
        flexDirection: 'row',
        gap: 10,
        marginBottom: 5
    },
    movieOptions: {
        flex: 1
    }
})

export default SearchInput;