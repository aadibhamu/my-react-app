import titli from "./titliimage.jpg";

const Seven = () => {
    const name = "Aadii";

    return (
        <div>
            <h1 className="title">my name is {name}</h1>

            <img src={titli} alt="demo" width="200" />

            <label htmlFor="username">Username:</label>
            <input id="username" type="text" />

            <h2 style={{ color: "blue", backgroundColor: "lightgray" }}>
                Styled Text
            </h2>
        </div>
    );
};

export default Seven;

  // react Jsx attribute
