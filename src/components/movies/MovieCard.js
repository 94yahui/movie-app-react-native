import { View, StyleSheet, Image } from "react-native";
import { Button, Card, Text } from "@rneui/themed";

const MovieCard = props => {

    const { navigation, imageUrl, title, popularity, releaseDate,overview } = props
    return (
            <View style={styles.contentContainer}>
                <Image
                    source={{ uri: `https://image.tmdb.org/t/p/w500${imageUrl}` }}
                    style={styles.image}
                />
                <View style={styles.content}>
                    <Card.Title
                        style={styles.titleStyle}
                    >{title}</Card.Title>
                    <Text>Popularity: {popularity}</Text>
                    <Text>Release Date: {releaseDate}</Text>
                    <Button
                        title="More Details"
                        onPress={() => { navigation.navigate('MovieDetails', { title, imageUrl, popularity, releaseDate, overview }) }}
                    />
                </View>
            </View>

    )
}

const styles = StyleSheet.create({
    contentContainer: {
        display: 'flex',
        flexDirection: 'row',
        gap: 10,
        marginBottom: 20
    },
    content: {
        flex: 1,
        padding: 3,
        // alignSelf:'flex-end',
        justifyContent: 'space-between'
    },
    image: {
        width: 100,
        height: 130,
        borderRadius: 5
    },
    titleStyle: {
        textAlign: 'left',
        marginBottom: 5,
        fontSize: 16
    }
})

export default MovieCard;