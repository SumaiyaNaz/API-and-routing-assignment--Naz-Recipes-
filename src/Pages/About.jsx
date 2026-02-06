import React from "react";

const About = () => {
  return (
    <>
      <div className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-md-6">
            <h2 className="fw-bold mb-3">About Naz Recipes</h2>

            <p>
              <strong>Naz Recipes</strong> is a simple and user-friendly recipe
              application created for food lovers who enjoy cooking at home. Our
              goal is to bring easy, delicious, and well-organized recipes to
              one place.
            </p>

            <p>
              This app offers a wide variety of cuisines with clear difficulty
              levels, calorie information, and helpful cooking details , you
              will find recipes that suit your needs.
            </p>

            <p>
              We believe cooking should be enjoyable, not stressful. That’s why
              Naz Recipes focuses on clean design, simple instructions, and a
              smooth browsing experience.
            </p>
          </div>

          <div className="col-md-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
              alt="Cooking food"
              className="img-fluid rounded shadow-lg"
              style={{ maxHeight: "520px", objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
