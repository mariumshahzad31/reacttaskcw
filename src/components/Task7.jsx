function Task7() {
  const fruits = ["Apple", "Mango", "Orange"];

  return (
    <>
      <h2>Fruit List</h2>
      <ul>
        {fruits.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
    </>
  );
}

export default Task7;
