import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-dark text-white py-5 mt-auto">
      <Container>
        <Row className="g-4">
          <Col lg={4} md={6}>
            <h5 className="text-warning fw-bold mb-3">
              <span className="me-2">🎮</span>
              GameZone
            </h5>
            <p className="text-light mb-3 pe-3">
              Your ultimate destination for premium gaming experiences. 
              Discover, purchase, and enjoy the latest games at unbeatable prices.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-light text-decoration-none hover-effect">
                <i className="fab fa-facebook-f me-1"></i>Facebook
              </a>
              <a href="#" className="text-light text-decoration-none hover-effect">
                <i className="fab fa-twitter me-1"></i>Twitter
              </a>
              <a href="#" className="text-light text-decoration-none hover-effect">
                <i className="fab fa-instagram me-1"></i>Instagram
              </a>
            </div>
          </Col>
          
          <Col lg={2} md={6}>
            <h6 className="text-warning fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="/" className="text-light text-decoration-none hover-effect">🏠 Home</a></li>
              <li className="mb-2"><a href="/games" className="text-light text-decoration-none hover-effect">🎯 All Games</a></li>
              <li className="mb-2"><a href="/about" className="text-light text-decoration-none hover-effect">ℹ️ About Us</a></li>
              <li className="mb-2"><a href="/contact" className="text-light text-decoration-none hover-effect">📞 Contact</a></li>
            </ul>
          </Col>
          
          <Col lg={2} md={6}>
            <h6 className="text-warning fw-bold mb-3">Categories</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#" className="text-light text-decoration-none hover-effect">⚔️ Action</a></li>
              <li className="mb-2"><a href="#" className="text-light text-decoration-none hover-effect">🏰 RPG</a></li>
              <li className="mb-2"><a href="#" className="text-light text-decoration-none hover-effect">🎯 Shooter</a></li>
              <li className="mb-2"><a href="#" className="text-light text-decoration-none hover-effect">🏃 Adventure</a></li>
            </ul>
          </Col>
          
          <Col lg={2} md={6}>
            <h6 className="text-warning fw-bold mb-3">Support</h6>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#" className="text-light text-decoration-none hover-effect">❓ Help Center</a></li>
              <li className="mb-2"><a href="#" className="text-light text-decoration-none hover-effect">🔒 Privacy Policy</a></li>
              <li className="mb-2"><a href="#" className="text-light text-decoration-none hover-effect">📋 Terms of Service</a></li>
              <li className="mb-2"><a href="#" className="text-light text-decoration-none hover-effect">💰 Refund Policy</a></li>
            </ul>
          </Col>
          
          <Col lg={2} md={12}>
            <h6 className="text-warning fw-bold mb-3">Contact Info</h6>
            <div className="text-light small">
              <p className="mb-2">
                <span className="me-2">📧</span>
                support@gamezone.com
              </p>
              <p className="mb-2">
                <span className="me-2">📞</span>
                +1 (555) 123-4567
              </p>
              <p className="mb-3">
                <span className="me-2">📍</span>
                123 Gaming Street<br />
                <span className="ms-3">Tech City, TC 12345</span>
              </p>
            </div>
          </Col>
        </Row>
        
        <hr className="my-4 border-secondary opacity-25" />
        
        <Row className="align-items-center">
          <Col md={6}>
            <p className="mb-0 text-muted small">
              &copy; 2024 GameZone. All rights reserved. | Made with ❤️ for gamers
            </p>
          </Col>
          <Col md={6} className="text-md-end mt-3 mt-md-0">
            <div className="d-flex justify-content-md-end justify-content-center gap-2 flex-wrap">
              <span className="badge bg-primary px-3 py-2">💳 VISA</span>
              <span className="badge bg-warning text-dark px-3 py-2">💳 Mastercard</span>
              <span className="badge bg-info px-3 py-2">💰 PayPal</span>
              <span className="badge bg-success px-3 py-2">🏦 Bank Transfer</span>
            </div>
          </Col>
        </Row>
      </Container>
      
      <style jsx>{`
        .hover-effect:hover {
          color: #ffc107 !important;
          transition: color 0.3s ease;
        }
      `}</style>
    </footer>
  );
}

export default Footer;