import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Image, Badge, Button, ListGroup } from "react-bootstrap";
import Loader from "../Components/Loader";

const Details = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/recipes/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setRecipe(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch Error:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Loader />;

  if (!recipe || recipe.message) {
    return (
      <Container className="text-center py-5">
        <h2 className="fw-bold">Recipe not found!</h2>
        <Button variant="dark" onClick={() => navigate("/recipes")}>Back to Recipes</Button>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Button variant="outline-dark" className="mb-4 rounded-pill px-4" onClick={() => navigate(-1)}>
        ← Back
      </Button>

      <Row className="g-4">
        <Col md={6}>
          <Image 
            src={recipe.image} 
            alt={recipe.name} 
            fluid 
            className="rounded-4 shadow border" 
          />
        </Col>

        <Col md={6}>
          <h1 className="fw-bold">{recipe.name}</h1>
          <div className="my-3 d-flex gap-2 flex-wrap">
            <Badge bg="dark" className="px-3 py-2">{recipe.cuisine}</Badge>
            <Badge bg="secondary" className="px-3 py-2">{recipe.difficulty}</Badge>
            <Badge bg="dark" text="white" className="px-3 py-2"> {recipe.caloriesPerServing} kcal</Badge>
          </div>

          <div className="p-3 bg-light rounded-3 border mb-4">
            <p className="mb-1"><strong>Prep Time:</strong> {recipe.prepTimeMinutes} mins</p>
            <p className="mb-1"><strong>Cook Time:</strong> {recipe.cookTimeMinutes} mins</p>
            <p className="mb-0"><strong>Servings:</strong> {recipe.servings}</p>
          </div>

          <h4 className="fw-bold">Ingredients:</h4>
          <ul className="list-unstyled">
            {recipe.ingredients?.map((ing, index) => (
              <li key={index} className="py-1 border-bottom">• {ing}</li>
            ))}
          </ul>
        </Col>

        <Col xs={12} className="mt-4">
          <div className="p-4 shadow-sm rounded-4 bg-white border">
            <h3 className="fw-bold mb-3 text-center">Cooking Instructions</h3>
            <ol className="lh-lg">
              {recipe.instructions?.map((step, index) => (
                <li key={index} className="mb-2">{step}</li>
              ))}
            </ol>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Details;