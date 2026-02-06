import { View, ScrollView } from "react-native";
import BottomSheetDropdown from "./BottomSheetDropdown";
import MovieLists from "./movies/MovieLists";
import { useState } from "react";

const TvShows = props => {
    const { navigation, type } = props

    const [selectedType, setSelectedType] = useState('popular')
    const [selectedLabel, setSelectedLabel] = useState('popular')
    const movieTypes = [
        { label: 'airing today', value: 'airing_today' },
        { label: 'on the air', value: 'on_the_air' },
        { label: 'popular', value: 'popular' },
        { label: 'top rated', value: 'top_rated' },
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
            <ScrollView style={{ marginBottom: 20 }}>
                <MovieLists
                    navigation={navigation}
                    type={type}
                    selectedTVshowType={selectedType}
                />
            </ScrollView>
        </View>
    )
}

export default TvShows;