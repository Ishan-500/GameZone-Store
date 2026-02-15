import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import NavbarComponent from './components/Navbar';
import GameCard from './components/GameCard';
import Cart from './components/Cart';
import ProductDetail from './components/ProductDetail';
import Footer from './components/Footer';
import Checkout from './components/Checkout';
import Login from './components/Login';
import Register from './components/Register';
import PaymentCallback from './components/PaymentCallback';
import CartPage from './components/CartPage';
import MyLibrary from './components/MyLibrary';

function App() {
  const [games, setGames] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Listen for cart clear event from payment callback
    const handleClearCart = () => {
      setCart([]);
    };
    window.addEventListener('clearCart', handleClearCart);
    
    const staticGames = [
      { id: 1, title: 'Elden Ring', category: 'RPG', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg', short_description: 'An epic action RPG with an open world.', price: '59.99', rating: 4.8 },
      { id: 2, title: 'Cyberpunk 2077', category: 'Action', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg', short_description: 'A futuristic open-world adventure.', price: '49.99', rating: 4.5 },
      { id: 3, title: 'God of War', category: 'Action', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/header.jpg', short_description: 'A mythological action game.', price: '39.99', rating: 4.7 },
      { id: 4, title: 'The Witcher 3', category: 'RPG', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg', short_description: 'A fantasy RPG masterpiece.', price: '29.99', rating: 4.9 },
      { id: 5, title: 'Call of Duty', category: 'Shooter', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1938090/header.jpg', short_description: 'A fast-paced military shooter.', price: '69.99', rating: 4.6 },
      { id: 6, title: 'Assassins Creed Valhalla', category: 'Action', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2208920/header.jpg', short_description: 'Viking adventure in medieval England.', price: '54.99', rating: 4.4 },
      { id: 7, title: 'Red Dead Redemption 2', category: 'Action', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg', short_description: 'Wild West open-world adventure.', price: '44.99', rating: 4.8 },
      { id: 8, title: 'Minecraft', category: 'Action', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg', short_description: 'Build and explore infinite worlds.', price: '26.95', rating: 4.7 },
      { id: 9, title: 'Grand Theft Auto V', category: 'Action', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg', short_description: 'Open-world crime adventure.', price: '29.99', rating: 4.6 },
      { id: 10, title: 'Valorant', category: 'Shooter', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1172620/header.jpg', short_description: 'Tactical 5v5 character-based shooter.', price: '0.00', rating: 4.3 },
      { id: 11, title: 'Apex Legends', category: 'Shooter', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg', short_description: 'Battle royale with unique legends.', price: '0.00', rating: 4.2 },
      { id: 12, title: 'Fortnite', category: 'Shooter', thumbnail: 'https://cdn2.unrealengine.com/fortnite-chapter-4-season-4-key-art-3840x2160-894deb2d8b5c.jpg', short_description: 'Battle royale with building mechanics.', price: '0.00', rating: 4.1 },
      { id: 13, title: 'Counter-Strike 2', category: 'Shooter', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg', short_description: 'Competitive tactical shooter.', price: '0.00', rating: 4.5 },
      { id: 14, title: 'Overwatch 2', category: 'Shooter', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2357570/header.jpg', short_description: 'Team-based multiplayer shooter.', price: '0.00', rating: 4.0 },
      { id: 15, title: 'Final Fantasy XIV', category: 'RPG', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/39210/header.jpg', short_description: 'Massively multiplayer online RPG.', price: '19.99', rating: 4.6 },
      { id: 16, title: 'World of Warcraft', category: 'RPG', thumbnail: 'https://bnetcmsus-a.akamaihd.net/cms/page_media/w4/W4NWIBHB37QF1462565650992.jpg', short_description: 'The legendary MMORPG experience.', price: '14.99', rating: 4.4 },
      { id: 17, title: 'Skyrim', category: 'RPG', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/489830/header.jpg', short_description: 'Open-world fantasy adventure.', price: '19.99', rating: 4.8 },
      { id: 18, title: 'Dark Souls III', category: 'RPG', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/374320/header.jpg', short_description: 'Challenging action RPG experience.', price: '39.99', rating: 4.7 },
      { id: 19, title: 'Persona 5 Royal', category: 'RPG', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1687950/header.jpg', short_description: 'Stylish JRPG with social elements.', price: '49.99', rating: 4.9 },
      { id: 20, title: 'Mass Effect Legendary', category: 'RPG', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1328670/header.jpg', short_description: 'Epic space opera trilogy.', price: '59.99', rating: 4.8 },
      { id: 21, title: 'Halo Infinite', category: 'Shooter', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1240440/header.jpg', short_description: 'Master Chief returns in epic style.', price: '59.99', rating: 4.3 },
      { id: 22, title: 'Destiny 2', category: 'Shooter', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1085660/header.jpg', short_description: 'Online multiplayer action shooter.', price: '0.00', rating: 4.2 },
      { id: 23, title: 'Battlefield 2042', category: 'Shooter', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1517290/header.jpg', short_description: 'Large-scale multiplayer warfare.', price: '39.99', rating: 3.8 },
      { id: 24, title: 'Spider-Man Remastered', category: 'Action', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1817070/header.jpg', short_description: 'Web-slinging superhero adventure.', price: '49.99', rating: 4.7 },
      { id: 25, title: 'Horizon Zero Dawn', category: 'Action', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1151640/header.jpg', short_description: 'Post-apocalyptic robot hunting.', price: '34.99', rating: 4.6 },
      { id: 26, title: 'Ghost of Tsushima', category: 'Action', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg', short_description: 'Samurai adventure in feudal Japan.', price: '49.99', rating: 4.8 },
      { id: 27, title: 'The Last of Us Part II', category: 'Action', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1888930/header.jpg', short_description: 'Post-apocalyptic survival story.', price: '39.99', rating: 4.5 },
      { id: 28, title: 'Mortal Kombat 11', category: 'Action', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/976310/header.jpg', short_description: 'Brutal fighting game experience.', price: '29.99', rating: 4.4 },
      { id: 29, title: 'Street Fighter 6', category: 'Action', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1364780/header.jpg', short_description: 'Classic fighting game returns.', price: '59.99', rating: 4.6 },
      { id: 30, title: 'Tekken 8', category: 'Action', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1778820/header.jpg', short_description: 'Next-gen fighting tournament.', price: '69.99', rating: 4.7 }
    ];
    setGames(staticGames);
    setLoading(false);
    
    return () => {
      window.removeEventListener('clearCart', handleClearCart);
    };
  }, []);

  const addToCart = (game) => {
    setCart([...cart, game]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const filteredGames = games.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'All' || game.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen" style={{backgroundColor: '#f8f9fa'}}>
      <NavbarComponent searchTerm={searchTerm} setSearchTerm={setSearchTerm} cart={cart} category={category} setCategory={setCategory} />
      
      {/* Hero Section */}
      <div className="bg-primary text-white text-center py-5" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">Welcome to GameZone</h1>
          <p className="lead mb-4">Discover Amazing Games at Unbeatable Prices</p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <button className="btn btn-warning btn-lg px-4 py-2 fw-semibold">
              🎮 Shop Games
            </button>
            <button 
              className="btn btn-success btn-lg px-4 py-2 fw-semibold"
              onClick={() => window.location.href = '/checkout'}
            >
              💳 Quick Buy
            </button>
          </div>
          <div className="mt-4">
            <small className="text-light">
              🔒 Secure payments • 🚚 Free delivery • 🔄 Easy returns
            </small>
          </div>
        </div>
      </div>

      <Routes>
        <Route
          path="/"
          element={
            <main className="container py-5">
              <h2 className="h2 fw-bold text-dark mb-4 text-center">Featured Games</h2>
              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : error ? (
                <div className="alert alert-danger text-center">{error}</div>
              ) : (
                <div className="row g-4">
                  {filteredGames.map((game) => (
                    <div key={game.id} className="col-md-6 col-lg-4 col-xl-3">
                      <GameCard game={game} addToCart={addToCart} />
                    </div>
                  ))}
                </div>
              )}
            </main>
          }
        />
        <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
        <Route path="/about" element={<div className="container py-5"><h2 className="h2 fw-bold">About GameZone</h2><p className="mt-4">Your premier destination for the best games!</p></div>} />
        <Route path="/checkout" element={<Checkout cart={cart} clearCart={clearCart} />} />
        <Route path="/payment/callback" element={<PaymentCallback />} />
        <Route path="/cart" element={<CartPage cart={cart} removeFromCart={removeFromCart} clearCart={clearCart} />} />
        <Route path="/library" element={<MyLibrary />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      
      <Cart cart={cart} removeFromCart={removeFromCart} clearCart={clearCart} />
      <Footer />
    </div>
  );
}

export default App;