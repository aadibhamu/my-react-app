

const Thirteen = () =>{

    const greet = (name) => {
        alert ("hello"+ name);

    } ;

    return (
        <div>
            <button onCLick ={() => greet ("Aadi")}>Greet</button>
        </div>
    );
};

export default Thirteen;
