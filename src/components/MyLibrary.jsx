import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';

function MyLibrary() {
  const [purchases, setPurchases] = useState([]);

  useEffect(() => {
    const userPurchases = JSON.parse(localStorage.getItem('userPurchases') || '[]');
    setPurchases(userPurchases);
  }, []);

  return (
    <Container className="py-5">
      <h2 className="mb-4">🎮 My Game Library</h2>
      
      {purchases.length === 0 ? (
        <div className="text-center py-5">
          <h4>No games purchased yet</h4>
          <p className="text-muted">Start building your library by purchasing games!</p>
        </div>
      ) : (
        <Row>
          {purchases.map((purchase, index) => (
            <Col md={6} lg={4} key={index} className="mb-4">
              <Card className="h-100">
                <Card.Img 
                  variant="top" 
                  src={purchase.game?.thumbnail || purchase.cart?.[0]?.thumbnail} 
                  style={{height: '200px', objectFit: 'cover'}}
                />
                <Card.Body>
                  <Card.Title>
                    {purchase.game?.title || `${purchase.cart?.length} Games Bundle`}
                  </Card.Title>
                  <div className="mb-2">
                    <Badge bg="success">Purchased</Badge>
                    <Badge bg="primary" className="ms-2">₹{(purchase.total * 83).toFixed(2)}</Badge>
                  </div>
                  <small className="text-muted">
                    Purchased on {new Date(purchase.purchaseDate).toLocaleDateString()}
                  </small>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default MyLibrary;