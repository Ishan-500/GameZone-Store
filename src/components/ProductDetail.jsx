import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const staticGames = [
      { id: 1, title: 'Elden Ring', category: 'RPG', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg', short_description: 'An epic action RPG with an open world filled with mystery and adventure.', price: '59.99', rating: 4.8, 
        description: 'THE NEW FANTASY ACTION RPG. Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.',
        features: ['Open World Exploration', 'Character Customization', 'Multiplayer Co-op', 'Epic Boss Battles'],
        screenshots: ['https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/ss_1.jpg', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/ss_2.jpg'] },
      { id: 2, title: 'Cyberpunk 2077', category: 'Action', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg', short_description: 'A futuristic open-world adventure in Night City.', price: '49.99', rating: 4.5,
        description: 'Cyberpunk 2077 is an open-world, action-adventure story set in Night City, a megalopolis obsessed with power, glamour and body modification.',
        features: ['Open World', 'Character Customization', 'Branching Storylines', 'Futuristic Setting'],
        screenshots: ['https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/ss_1.jpg', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/ss_2.jpg'] },
      { id: 3, title: 'God of War', category: 'Action', thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/header.jpg', short_description: 'A mythological action game featuring Kratos and Atreus.', price: '39.99', rating: 4.7,
        description: 'His vengeance against the Gods of Olympus years behind him, Kratos now lives as a man in the realm of Norse Gods and monsters.',
        features: ['Norse Mythology', 'Father-Son Journey', 'Brutal Combat', 'Stunning Visuals'],
        screenshots: ['https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/ss_1.jpg', 'https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/ss_2.jpg'] }
    ];
    
    const foundGame = staticGames.find(g => g.id === parseInt(id));
    if (foundGame) {
      setGame(foundGame);
    } else {
      setError('Game not found');
    }
    setLoading(false);
  }, [id]);

  if (loading) return (
    <div className="container mx-auto py-20 px-4 text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
      <p className="text-gray-600">Loading game details...</p>
    </div>
  );
  
  if (error) return (
    <div className="container mx-auto py-20 px-4 text-center">
      <p className="text-red-600 text-xl">{error}</p>
      <Link to="/" className="text-blue-600 hover:underline mt-4 inline-block">← Back to Home</Link>
    </div>
  );
  
  if (!game) return null;

  const isOnSale = parseFloat(game.price) > 0 && parseFloat(game.price) < 40;
  const isFree = parseFloat(game.price) === 0;

  return (
    <div className="container mx-auto py-10 px-4">
      <Link to="/" className="text-blue-600 hover:underline mb-6 inline-block">← Back to Store</Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Game Images */}
        <div>
          <div className="relative mb-4">
            <img 
              src={game.thumbnail} 
              alt={game.title} 
              className="w-full h-96 object-cover rounded-lg shadow-lg" 
            />
            {isOnSale && !isFree && (
              <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 text-sm font-bold rounded">
                SALE
              </div>
            )}
            {isFree && (
              <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 text-sm font-bold rounded">
                FREE
              </div>
            )}
          </div>
          
          {game.screenshots && (
            <div className="grid grid-cols-2 gap-2">
              {game.screenshots.map((screenshot, index) => (
                <img 
                  key={index}
                  src={screenshot} 
                  alt={`${game.title} screenshot ${index + 1}`}
                  className="w-full h-24 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setSelectedImage(index)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Game Details */}
        <div>
          <div className="mb-4">
            <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">{game.category}</span>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{game.title}</h1>
          
          <div className="flex items-center mb-6">
            <div className="flex text-yellow-400 text-lg mr-3">
              {'★'.repeat(Math.floor(game.rating))}{'☆'.repeat(5 - Math.floor(game.rating))}
            </div>
            <span className="text-gray-600">({game.rating}/5)</span>
          </div>
          
          <div className="mb-6">
            {isFree ? (
              <span className="text-4xl font-bold text-green-600">FREE</span>
            ) : (
              <div className="flex items-center space-x-3">
                {isOnSale && (
                  <span className="text-gray-500 text-xl line-through">${(parseFloat(game.price) * 1.4).toFixed(2)}</span>
                )}
                <span className="text-4xl font-bold text-green-600">${game.price}</span>
              </div>
            )}
          </div>
          
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">{game.description || game.short_description}</p>
          
          {game.features && (
            <div className="mb-6">
              <h3 className="text-xl font-bold mb-3">Key Features:</h3>
              <ul className="space-y-2">
                {game.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="space-y-3">
            <button
              onClick={() => addToCart(game)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-6 rounded-lg transition-colors text-lg"
            >
              {isFree ? '🎮 Play Now' : '🛒 Add to Cart'}
            </button>
            
            <div className="grid grid-cols-2 gap-3">
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors">
                ♡ Add to Wishlist
              </button>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors">
                📊 Compare
              </button>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h4 className="font-semibold mb-2">System Requirements:</h4>
            <p className="text-sm text-gray-600">Windows 10, 8GB RAM, DirectX 11 compatible graphics card</p>
          </div>
        </div>
      </div>
      
      {/* Reviews Section */}
      <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-2xl font-bold mb-6">Customer Reviews</h3>
        <div className="space-y-4">
          <div className="border-b pb-4">
            <div className="flex items-center mb-2">
              <span className="text-yellow-400">★★★★★</span>
              <span className="ml-2 font-semibold">Amazing Game!</span>
            </div>
            <p className="text-gray-700">This game exceeded all my expectations. The graphics are stunning and the gameplay is incredibly engaging.</p>
            <p className="text-sm text-gray-500 mt-2">- GameLover123</p>
          </div>
          <div className="border-b pb-4">
            <div className="flex items-center mb-2">
              <span className="text-yellow-400">★★★★☆</span>
              <span className="ml-2 font-semibold">Great value for money</span>
            </div>
            <p className="text-gray-700">Really enjoying this game. Worth every penny and provides hours of entertainment.</p>
            <p className="text-sm text-gray-500 mt-2">- ProGamer456</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;