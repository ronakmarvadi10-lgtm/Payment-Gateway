import "./Category.css";
import { useNavigate } from "react-router-dom";

function Category() {

  const navigate = useNavigate();

  return (
    <div className="category">

      <div
        className="card"
        onClick={() => navigate("/products/category/Running")}
      >
        <img
          src="https://images.puma.com/image/upload/f_auto,q_auto/global/379438/01/sv01/fnd/IND/fmt/png"
          alt="Running"
        />
        <h3>Running</h3>
      </div>

      <div
        className="card"
        onClick={() => navigate("/products/category/Training")}
      >
        <img
          src="https://images.puma.com/image/upload/f_auto,q_auto/global/392290/01/sv01/fnd/IND/fmt/png"
          alt="Training"
        />
        <h3>Training</h3>
      </div>

      <div
        className="card"
        onClick={() => navigate("/products/category/Lifestyle")}
      >
        <img
          src="https://images.puma.com/image/upload/f_auto,q_auto/global/392326/01/sv01/fnd/IND/fmt/png"
          alt="Lifestyle"
        />
        <h3>Lifestyle</h3>
      </div>

    </div>
  );
}

export default Category;