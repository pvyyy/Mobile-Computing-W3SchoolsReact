function Car({color, brand, ...rest}) {
  return (
    <h2>My {brand} {rest.model} is {color}!</h2>
  );
}

createRoot(document.getElementById('root17')).render(
  <Car brand="Ford" model="Mustang" color="red" year={1969} />
);