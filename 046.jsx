import ThemeContext from "./ThemeContext";
import Parent from "./parent";

function Fortysix() {

    const theme = "dark";

    return (
        <ThemeContext.Provider value={theme}>
            <Parent />
        </ThemeContext.Provider>
    );
}

export default Fortysix;