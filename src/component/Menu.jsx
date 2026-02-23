import { useEffect, useState } from "react";

function Menu({ addToCart }) {
  const [foods, setFoods] = useState([]);

  const getRandomPrice = () => {
    return Math.floor(Math.random() * 10) + 3; // $3 - $12
  };

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=")
      .then(res => res.json())
      .then(data => {
        const foodsWithPrice = data.meals.map(food => ({
          ...food,
          price: getRandomPrice()
        }));
        setFoods(foodsWithPrice);
      });
  }, []);

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4 display-6 fw-bold">
        Menu
      </h2>

      <div className="row">
        {foods.map(food => (
          <div key={food.idMeal} className="col-lg-3 col-md-4 col-sm-6 mb-4">
            <div className="card h-100 shadow-sm border-0">
              <img 
                src={food.strMealThumb} 
                className="card-img-top"
                alt={food.strMeal}
                style={{ height: "180px", objectFit: "cover" }}
              />

              <div className="card-body text-center">
                <h5 className="card-title fw-bold">
                  {food.strMeal}
                </h5>
                <p className="text-danger fs-5 fw-bold">
                  ${food.price}
                </p>

                <button 
                  className="btn btn-primary w-100 fw-bold"
                  onClick={() => addToCart({
                    id: food.idMeal,
                    title: food.strMeal,
                    price: food.price
                  })}
                >
                   Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
