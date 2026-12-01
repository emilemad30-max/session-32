import axios from "axios";
import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { Row, Col } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import "./Product.css";

function Product({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://6ad4af3348476c0785d93108.mockapi.io/prodect")
      .then((res) => {
        console.log(res.data);
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError(true);
        setLoading(false);
      });
  }, []);

  const handleBuy = (product) => {
    const islog = localStorage.getItem("islog");
    const user = localStorage.getItem("User");

    if (islog !== "true" || !user) {
      alert("You must log in or create an account first to complete the purchase.");
      navigate("/l");
      return;
    }

    if (onAddToCart) {
      onAddToCart(product);
    } else {
      console.log("Buying product:", product);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>Something went wrong!</h2>;
  }

  return (
    <Row>
      {products.map((product) => (
        <Col key={product.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
          <Card className="divt h-100">
            <Card.Img variant="top" src={product.image} className="img1" />
            <Card.Body className="d-flex flex-column justify-content-between">
              <div className="text-center md:text-center lg:text-center">
                <Card.Title>{product.title || product.name}</Card.Title>
                <Card.Text className="des1">{product.description}</Card.Text>
              </div>

              <div className="d-flex gap-3 mt-3 justify-content-center">
                <Button
                  variant="success"
                  className="but1"
                  onClick={() =>
                    handleBuy({
                      id: product.id,
                      name: product.title || product.name,
                      price: Number(product.price) || 0,
                      img: product.image || product.img || "",
                    })
                  }
                >
                  Buy
                </Button>

                <Button
                  as={Link}
                  to={`/pro/${product.id}`}
                  variant="primary"
                  className="but1"
                >
                  Details
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}

export default Product;