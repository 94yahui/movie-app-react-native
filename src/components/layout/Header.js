import { Header as HedaerRNE } from "@rneui/themed";

const Header = ()=>{
    return (
        <HedaerRNE backgroundColor="#023047" centerComponent={{
            text: 'Movies App',
            style: {
                color: 'white', fontSize: 18, fontWeight: 'bold'
            }
        }}/>
    )
}

export default Header;