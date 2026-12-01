import React, { useState, useEffect } from "react";
import axios from "axios";
import { NavLink, Link } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Offcanvas from "react-bootstrap/Offcanvas";
import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";
import { FaShoppingCart, FaSearch } from "react-icons/fa";

function Mynav({
  cartItems = [],
  onIncrease,
  onDecrease,
  onRemove,
  onClearCart,
}) {
  const [products, setProducts] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    axios
      .get("https://6ad4af3348476c0785d93108.mockapi.io/prodect")
      .then((res) => {
        setProducts(Array.isArray(res.data) ? res.data : []);
      })
      .catch((error) => {
        console.log("Error fetching products:", error);
      });
  }, []);

  const filteredProducts = Array.isArray(products)
    ? products.filter((product) => {
        const productName = String(product?.name || product?.title || "");
        return productName
          .toLowerCase()
          .startsWith(searchTerm.trim().toLowerCase());
      })
    : [];

  const totalCount = cartItems.reduce(
    (sum, item) => sum + (item.quantity || 1),
    0
  );

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (item.quantity || 1),
    0
  );

  const handleCheckoutSubmit = () => {
    // المكان الفاضي لإرسال الطلب للسيرفر لاحقاً

    if (typeof onClearCart === "function") {
      onClearCart();
    } else {
      cartItems.splice(0, cartItems.length);
    }

    setShowCart(false);
  };

  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark" sticky="top">
        <Container>
          <Navbar.Brand as={Link} to="/">
            𝒜𝓉𝒽𝒶𝓇
          </Navbar.Brand>

          <Nav className="me-auto align-items-center">
            <NavLink
              className={({ isActive }) => (isActive ? "text-danger" : "")}
              style={{
                marginRight: "10px",
                textDecoration: "none",
                color: "white",
              }}
              to="/"
            >
              Home
            </NavLink>

            <NavLink
              className={({ isActive }) => (isActive ? "text-danger" : "")}
              style={{
                marginRight: "10px",
                textDecoration: "none",
                color: "white",
              }}
              to="/P"
            >
              Product
            </NavLink>

            <NavLink
              className={({ isActive }) => (isActive ? "text-danger" : "")}
              style={{
                marginRight: "10px",
                textDecoration: "none",
                color: "white",
              }}
              to="/l"
            >
              Login
            </NavLink>

            {/* Research */}
            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
              }}
            >
              {showSearch && (
                <input
                  type="text"
                  placeholder="اكتب أول حرف..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  autoFocus
                  style={{
                    padding: "4px 10px",
                    borderRadius: "5px",
                    border: "1px solid #ccc",
                    outline: "none",
                    marginRight: "8px",
                    backgroundColor: "#222",
                    color: "white",
                  }}
                />
              )}

              <span
                onClick={() => {
                  setShowSearch((prev) => !prev);
                  setSearchTerm("");
                }}
                style={{
                  marginRight: "10px",
                  cursor: "pointer",
                  color: "white",
                  display: "inline-flex",
                  alignItems: "center",
                }}
              >
                <FaSearch size={17} color="white" />
              </span>

              {showSearch && searchTerm.trim() !== "" && (
                <div
                  style={{
                    position: "absolute",
                    top: "35px",
                    left: "0",
                    width: "250px",
                    backgroundColor: "#1c1c1c",
                    border: "1px solid #444",
                    borderRadius: "5px",
                    zIndex: 1000,
                    maxHeight: "260px",
                    overflowY: "auto",
                  }}
                >
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product, index) => (
                      <Link
                        key={product?.id || index}
                        to={`/pro/${product?.id}`}
                        onClick={() => {
                          setShowSearch(false);
                          setSearchTerm("");
                        }}
                        style={{
                          display: "block",
                          padding: "8px 12px",
                          borderBottom: "1px solid #333",
                          color: "white",
                          fontSize: "14px",
                          textDecoration: "none",
                        }}
                      >
                        {product?.name || product?.title || "منتج بدون اسم"}
                      </Link>
                    ))
                  ) : (
                    <div
                      style={{
                        padding: "8px 12px",
                        color: "#aaa",
                        fontSize: "13px",
                      }}
                    >
                    not anything
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Cart */}
            <span
              onClick={() => setShowCart(true)}
              style={{
                marginRight: "10px",
                cursor: "pointer",
                color: "white",
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
              }}
            >
              <FaShoppingCart size={17} color="white" />
              {totalCount > 0 && (
                <Badge bg="danger" pill>
                  {totalCount}
                </Badge>
              )}
            </span>
          </Nav>
        </Container>
      </Navbar>

      {/* Shopping Cart Offcanvas */}
      <Offcanvas
        show={showCart}
        onHide={() => setShowCart(false)}
        placement="end"
        bg="dark"
        data-bs-theme="dark"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title className="text-white">
            Shopping Cart ({totalCount})
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="d-flex flex-column justify-content-between text-white">
          <div className="cart-items">
            {cartItems.length === 0 ? (
              <p className="text-center text-white-50 my-4">
                Your cart is empty.
              </p>
            ) : (
              cartItems.map((item, index) => (
                <div
                  key={item.id || item.name || index}
                  className="cart-item d-flex align-items-center justify-content-between border-bottom py-3 text-white"
                >
                  <div className="d-flex align-items-center">
                    <img
                      src={item.img || item.image || ""}
                      alt={item.name || item.title || "Product"}
                      style={{
                        width: "70px",
                        height: "60px",
                        objectFit: "cover",
                      }}
                      className="rounded me-2"
                    />
                    <div>
                      <h6 className="mb-1 fw-bold" style={{ fontSize: "13px" }}>
                        {item.name || item.title}
                      </h6>
                      <small className="text-white-50 d-block mb-1">
                        {item.price} EGP
                      </small>
                      <div className="d-inline-flex align-items-center gap-1">
                        <Button
                          variant="outline-light"
                          size="sm"
                          style={{ padding: "1px 7px", lineHeight: 1.2 }}
                          onClick={() => onDecrease && onDecrease(item, index)}
                        >
                          -
                        </Button>
                        <span
                          style={{
                            minWidth: "22px",
                            textAlign: "center",
                            fontSize: "13px",
                          }}
                        >
                          {item.quantity || 1}
                        </span>
                        <Button
                          variant="outline-light"
                          size="sm"
                          style={{ padding: "1px 7px", lineHeight: 1.2 }}
                          onClick={() => onIncrease && onIncrease(item, index)}
                        >
                          +
                        </Button>
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="outline-danger"
                    size="sm"
                    className="ms-2 px-2 py-1"
                    onClick={() => onRemove && onRemove(item, index)}
                  >
                    Cancel
                  </Button>
                </div>
              ))
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="border-top pt-3 mt-3">
              <div className="d-flex justify-content-between align-items-center fw-bold fs-6">
                <span>Total:</span>
                <span id="cart-total">{totalPrice.toLocaleString()} EGP</span>
              </div>
              <Button
                variant="success"
                size="sm"
                className="w-100 mt-2"
                onClick={handleCheckoutSubmit}
              >
                Submit
              </Button>
            </div>
          )}
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}

export default Mynav;
