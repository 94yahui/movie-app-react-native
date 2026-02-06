import { View, StyleSheet, Text } from "react-native";
import MovieCard from "./MovieCard";
import { MovieService, TVService, SearchService } from "../../services/apiService";
import { useState, useEffect } from "react";
import { FlatList } from "react-native";

const MovieLists = props => {
    const { navigation, type, inputText, searchType, selectedMovieType, selectedTVshowType } = props
    const [movieInfo, setMovieInfo] = useState([])

    const loadMovieData = async () => {
        if (type == 'movie') {
            let movieData = await MovieService.getNowPlaying()
            switch(selectedMovieType) {
                case 'now_playing':
                     movieData = await MovieService.getNowPlaying()
                     break;
                case 'popular':
                     movieData = await MovieService.getPopular()
                     break;
                case 'top_rated':
                     movieData = await MovieService.getTopRated()
                     break;
                case 'upcoming':
                     movieData = await MovieService.getUpcoming()
                     break;
            }
            setMovieInfo(movieData)
            // console.log(movieInfo)
        } else if (type == 'TVShow') {
            let TVShowData = await TVService.getPopular()
            switch(selectedTVshowType) {
                case 'airing_today':
                     TVShowData = await TVService.getAiringToday()
                     break;
                case 'popular':
                     TVShowData = await TVService.getPopular()
                     break;
                case 'top_rated':
                     TVShowData = await TVService.getTopRated()
                     break;
                case 'on_the_air':
                     TVShowData = await TVService.getOnTheAir()
                     break;
            }
            setMovieInfo(TVShowData)
        } else {
            if (inputText !== '' && searchType !== '') {
                const searchData = await SearchService.search(searchType, inputText)
                if (searchType === 'multi') {
                    const filtered = searchData.filter(
                        item => item.media_type === 'movie' || item.media_type === 'tv'
                    )
                    setMovieInfo(filtered)
                } else {
                    setMovieInfo(searchData)
                }
            }
            else {
                setMovieInfo([])
            }
        }
    }

    useEffect(() => {
        loadMovieData()
    }, [type, inputText, searchType, selectedMovieType, selectedTVshowType])

    return (
        <View style={{ marginTop: 10, padding: 10}}>
            {movieInfo.length === 0 ?
                <Text
                    style={{ textAlign: 'center', fontSize: 20, fontWeight: 'bold', marginTop: 80 }}
                >Please initiate a search</Text>
                : 
                // <View style={{height: '100vh' }}>
                <FlatList
                // style={{padding:10}}
                    data={movieInfo}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <MovieCard
                            imageUrl={item.poster_path}
                            title={item.title || item.name}
                            popularity={item.popularity}
                            releaseDate={item.release_date || item.first_air_date}
                            overview={item.overview}
                            navigation={navigation} />
                    )}
                >
                </FlatList>
                // </View>
                }

        </View>
    )
}


export default MovieLists;