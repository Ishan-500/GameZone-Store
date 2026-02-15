import { Container, Row, Col, Card, Button, ListGroup, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function CartPage({ cart, removeFromCart, clearCart }) {
  const total = cart.reduce((sum, item) => sum + parseFloat(item.price), 0);
  const itemCount = cart.length;

  if (cart.length === 0) {
    return (
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={8} className="text-center">
            <div className="py-5">
              <h2 className="display-4 mb-4">🛒</h2>
              <h3 className="mb-3">Your Cart is Empty</h3>
              <p className="text-muted mb-4">Looks like you haven't added any games to your cart yet.</p>
              <Link to="/" className="btn btn-primary btn-lg">
                Continue Shopping
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row>
        <Col lg={8}>
          <Card className="shadow-sm border-0 mb-4">
            <Card.Header className="bg-primary text-white">
              <h4 className="mb-0">
                🛒 Shopping Cart ({itemCount} {itemCount === 1 ? 'item' : 'items'})
              </h4>
            </Card.Header>
            <Card.Body className="p-0">
              <ListGroup variant="flush">
                {cart.map((item, index) => (
                  <ListGroup.Item key={index} className="p-4">
                    <Row className="align-items-center">
                      <Col md={2}>
                        <img 
                          src={item.thumbnail} 
                          alt={item.title}
                          className="img-fluid rounded"
                          style={{height: '80px', objectFit: 'cover'}}
                        />
                      </Col>
                      <Col md={6}>
                        <h5 className="mb-1">{item.title}</h5>
                        <p className="text-muted mb-1 small">{item.short_description}</p>
                        <Badge bg="secondary" className="me-2">{item.category}</Badge>
                        <div className="text-warning small">
                          {'★'.repeat(Math.floor(item.rating))} ({item.rating})
                        </div>
                      </Col>
                      <Col md={2} className="text-center">
                        <h5 className="text-success mb-0">
                          {parseFloat(item.price) === 0 ? 'FREE' : `$${item.price}`}
                        </h5>
                      </Col>
                      <Col md={2} className="text-end">
                        <Button 
                          variant="outline-danger" 
                          size="sm"
                          onClick={() => removeFromCart(item.id)}
                        >
                          🗑️ Remove
                        </Button>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>

          <div className="d-flex justify-content-between">
            <Button variant="outline-secondary" onClick={clearCart}>
              🗑️ Clear Cart
            </Button>
            <Link to="/" className="btn btn-outline-primary">
              ← Continue Shopping
            </Link>
          </div>
        </Col>

        <Col lg={4}>
          <Card className="shadow-sm border-0 sticky-top" style={{top: '20px'}}>
            <Card.Header className="bg-success text-white">
              <h5 className="mb-0">💰 Order Summary</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-flex justify-content-between mb-3">
                <span>Subtotal ({itemCount} items):</span>
                <span className="fw-bold">${total.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Shipping:</span>
                <span className="text-success fw-bold">FREE</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Tax:</span>
                <span>${(total * 0.08).toFixed(2)}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-4">
                <h5>Total:</h5>
                <h5 className="text-success">${(total + (total * 0.08)).toFixed(2)}</h5>
              </div>
              
              <div className="d-grid gap-2">
                <Link to="/checkout" className="btn btn-success btn-lg">
                  🚀 Proceed to Checkout
                </Link>
                <Button variant="outline-primary">
                  💳 Buy with PayPal
                </Button>
              </div>

              <div className="mt-4 p-3 bg-light rounded">
                <h6 className="text-success mb-2">🛡️ Secure Checkout</h6>
                <small className="text-muted">
                  Your payment information is encrypted and secure. 
                  We accept all major credit cards and PayPal.
                </small>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default CartPage;