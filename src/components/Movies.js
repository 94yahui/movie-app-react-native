import { ScrollView, View } from "react-native";
import BottomSheetDropdown from "./BottomSheetDropdown";
import MovieLists from "./movies/MovieLists";
import { useState } from "react";

const Movies = props => {
    const { navigation, type } = props

    const [selectedType, setSelectedType] = useState('popular')
    const [selectedLabel, setSelectedLabel] = useState('popular')
    const movieTypes = [
        { label: 'now playing', value: 'now_playing' },
        { label: 'popular', value: 'popular' },
        { label: 'top rated', value: 'top_rated' },
        { label: 'upcoming', value: 'upcoming' },
    ];
    return (
        <View style={{ padding: 10 }}>
            <BottomSheetDropdown
                options={movieTypes}
                selected={selectedType}
                onSelect={setSelectedType}
                onSelectLabel={setSelectedLabel}
                selectedLabel={selectedLabel}

            />

            <ScrollView style={{marginBottom:20}}>
                <MovieLists
                    navigation={navigation}
                    type={type}
                    selectedMovieType={selectedType}
                />
            </ScrollView>
        </View>
    )
}

export default Movies;