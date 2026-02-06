import { View, StyleSheet, Image, Text } from "react-native";

const MovieInfo = props => {
    const { route } = props
    return (
        <View style={styles.movieInfoCotainer}>
            <Text style={styles.title}>
                {route.params.title}
            </Text>
            <Image
                source={{ uri: `https://image.tmdb.org/t/p/w500${route.params.imageUrl}` }}
                style={styles.image}
            />

            <Text style={styles.article}>
                {route.params.overview}
            </Text>
            <Text style={{ fontSize: 12, alignSelf: 'flex-start' }}>
                Popularity: {route.params.popularity} | Release Date: {route.params.releaseDate}
            </Text>
        </View>
    )
}


const styles = StyleSheet.create({
    movieInfoCotainer: {
        padding: 50,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 50
    },

    image: {
        width: 250,
        height: 250,
        marginBottom: 30
    },

    article: {
        marginBottom: 30
    }
})

export default MovieInfo;