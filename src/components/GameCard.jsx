import { Link } from "react-router-dom"
import { Card, Button } from "react-bootstrap";

function GameCard({ game, addToCart }) {
  const isOnSale = parseFloat(game.price) > 0 && parseFloat(game.price) < 40;
  const isFree = parseFloat(game.price) === 0;

  return (
    <Card className="h-100 shadow-sm border-0 game-card">
      <div className="position-relative">
        <Link to={`/product/${game.id}`}>
          <Card.Img 
            variant="top" 
            src={game.thumbnail ?? "https://via.placeholder.com/300x200"} 
            alt={game.title}
            style={{height: '200px', objectFit: 'cover'}}
            className="card-img-hover"
          />
        </Link>
        
        {isOnSale && !isFree && (
          <div className="position-absolute top-0 start-0 m-2">
            <span className="badge bg-danger">🔥 SALE</span>
          </div>
        )}
        {isFree && (
          <div className="position-absolute top-0 start-0 m-2">
            <span className="badge bg-success">✨ FREE</span>
          </div>
        )}
        
        <div className="position-absolute top-0 end-0 m-2">
          <span className="badge bg-dark">{game.category}</span>
        </div>
      </div>
      
      <Card.Body className="d-flex flex-column">
        <Link to={`/product/${game.id}`} className="text-decoration-none">
          <Card.Title className="text-dark hover-primary mb-3">
            {game.title}
          </Card.Title>
        </Link>
        
        <Card.Text className="text-muted small mb-3 flex-grow-1">
          {game.short_description}
        </Card.Text>
        
        <div className="d-flex align-items-center mb-3">
          <div className="text-warning me-2">
            {'★'.repeat(Math.floor(game.rating))}{'☆'.repeat(5 - Math.floor(game.rating))}
          </div>
          <small className="text-muted">({game.rating})</small>
        </div>
        
        <div className="d-flex align-items-center justify-content-between mb-3">
          {isFree ? (
            <h4 className="text-success mb-0 fw-bold">FREE</h4>
          ) : (
            <div className="d-flex align-items-center">
              {isOnSale && (
                <span className="text-muted text-decoration-line-through me-2">
                  ${(parseFloat(game.price) * 1.4).toFixed(2)}
                </span>
              )}
              <h4 className="text-success mb-0 fw-bold">${game.price}</h4>
            </div>
          )}
        </div>
        
        <Button
          variant="primary"
          className="w-100 mb-2 fw-semibold"
          onClick={(e) => {
            e.preventDefault();
            addToCart(game);
          }}
        >
          {isFree ? '🎮 Play Now' : '🛒 Add to Cart'}
        </Button>
        
        <div className="d-flex gap-2">
          <Button variant="outline-secondary" size="sm" className="flex-fill">
            ♡ Wishlist
          </Button>
          <Button variant="outline-secondary" size="sm" className="flex-fill">
            🔄 Compare
          </Button>
        </div>
      </Card.Body>
    </Card>
  )
}

export default GameCard