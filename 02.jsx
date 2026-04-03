

const Names = () => {
const names = ["Aadi", "Rahul", "Aman"];

return (
  <div>
    {names.map((name) => (
      <p>{name}</p>
    ))}
  </div>
);
};

export default Names;


//Arrow method 