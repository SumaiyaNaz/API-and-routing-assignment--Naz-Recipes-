import React, { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";
import Loader from "./Loader";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data.recipes);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <Loader />;
  }
  

  return (
    <div className="container-fluid py-5 "> 
      <div className="container">
        <h2 className="fw-bold text-center mb-5" style={{ color: "#333" }}>
          Our Special Recipes
        </h2>
        
        <div className="row g-4 justify-content-center"> 
          {recipes.map((item) => (
            <div key={item.id} className="col-12 col-sm-6 col-lg-4 d-flex justify-content-center">
              <Card 
                className="shadow-sm border-0 rounded-4 overflow-hidden h-100" 
                style={{ maxWidth: "22rem", transition: "0.3s" }}
              >
                <div className="p-0">
                   <Card.Img 
                     variant="top" 
                     src={item.image} 
                     className="rounded-4" 
                     style={{ height: "250px", objectFit: "cover" }}
                   />
                </div>

                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fw-bold mb-2">{item.name}</Card.Title>

                  <Card.Text className="text-muted small mb-3">
                    <span className="d-block"><strong>Cuisine:</strong> {item.cuisine}</span>
                    <span className="d-block"><strong>Difficulty:</strong> {item.difficulty}</span>
                    <span className="d-block"><strong>Calories:</strong> {item.caloriesPerServing} kcal</span>
                  </Card.Text>

                  <div className="mb-3">
                    {item.tags.slice(0, 3).map((tag, index) => (
                      <Badge 
                        bg="light" 
                        text="dark" 
                        className="me-1 border fw-normal" 
                        key={index}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-auto d-grid">
                    <Button variant="dark" className="rounded-3 py-2 fw-bold"onClick={() => navigate(`/details/${item.id}`)}>
                      View Recipe
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;