import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Container, Card, Button } from "react-bootstrap";
import "./Product.css";

function ProductDetails({ onAddToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);

    axios
      .get(`https://6ad4af3348476c0785d93108.mockapi.io/prodect/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setError(true);
        setLoading(false);
      });
  }, [id]);

  const handleBuy = (item) => {
    const islog = localStorage.getItem("islog");
    const user = localStorage.getItem("User");

    if (islog !== "true" && !user) {
      alert("You must log in or create an account first to complete the purchase.");
      navigate("/l");
      return;
    }

    if (onAddToCart) {
      onAddToCart(item);
    } else {
      console.log("Buying product:", item);
    }
  };

  if (loading) return <h2>Loading details...</h2>;
  if (error || !product) return <h2>Product not found!</h2>;

  return (
    <Container className="my-4">
      <Card>
        <Card.Img
          variant="top"
          src={product.image}
          style={{ maxHeight: "350px", objectFit: "contain" }}
        />
        <Card.Body className="text-center md:text-center lg:text-center">
          <Card.Title>{product.title || product.name}</Card.Title>
          <Card.Text>{product.description}</Card.Text>
          {product.price !== undefined && product.price !== null && (
            <Card.Text>
              <strong>Price:</strong> {product.price}$
            </Card.Text>
          )}
          <div className="d-flex gap-2">
            <Button
              variant="success"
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
            <Button as={Link} to="/p" variant="secondary">
              Back to Products
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default ProductDetails;