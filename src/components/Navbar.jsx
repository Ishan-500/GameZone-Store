import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Navbar, Nav, Form, FormControl, Container, Dropdown } from 'react-bootstrap';

function NavbarComponent({ searchTerm, setSearchTerm, cart, category, setCategory }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Navbar bg="dark" variant="dark" expand="lg" expanded={expanded} className="py-3 shadow-md">
      <Container>
        <Navbar.Brand as={Link} to="/" className="text-2xl font-bold text-yellow-400">
          GameZone
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" onClick={() => setExpanded(!expanded)} />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active text-white' : 'text-white'}`} onClick={() => setExpanded(false)}>Home</NavLink>
            <NavLink to="/library" className={({ isActive }) => `nav-link ${isActive ? 'active text-white' : 'text-white'}`} onClick={() => setExpanded(false)}>My Library</NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active text-white' : 'text-white'}`} onClick={() => setExpanded(false)}>About</NavLink>
          </Nav>
          <Form className="d-flex me-3">
            <FormControl type="text" placeholder="Search games..." className="me-2 bg-light text-dark border-0" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </Form>
          <Dropdown onSelect={(c) => setCategory(c || 'All')}>
            <Dropdown.Toggle variant="outline-light" id="category-dropdown">
              {category || 'All Categories'}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item eventKey="All">All Categories</Dropdown.Item>
              <Dropdown.Item eventKey="RPG">RPG</Dropdown.Item>
              <Dropdown.Item eventKey="Action">Action</Dropdown.Item>
              <Dropdown.Item eventKey="Shooter">Shooter</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
          <Nav>
            <Link to="/login" className="nav-link text-white">
              Login
            </Link>
            <Link to="/cart" className="nav-link text-white position-relative">
              Cart
              {cart.length > 0 && (
                <span className="badge bg-danger rounded-pill position-absolute top-0 end-0 translate-middle">{cart.length}</span>
              )}
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;