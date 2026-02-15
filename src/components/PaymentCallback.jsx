import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PhonePeService } from '../services/phonepeService';

function PaymentCallback() {
  const [status, setStatus] = useState('processing');
  const [message, setMessage] = useState('Processing your payment...');
  const navigate = useNavigate();

  useEffect(() => {
    const checkPaymentStatus = async () => {
      try {
        const pendingOrder = localStorage.getItem('pendingOrder');
        if (!pendingOrder) {
          setStatus('error');
          setMessage('No pending order found');
          return;
        }

        const orderData = JSON.parse(pendingOrder);
        const result = await PhonePeService.checkPaymentStatus(orderData.transactionId);

        if (result.success && result.data.state === 'COMPLETED') {
          setStatus('success');
          setMessage(`Payment successful! ₹${(orderData.total * 83).toFixed(2)} paid via PhonePe.`);
          
          // Save purchase to user's library
          const purchases = JSON.parse(localStorage.getItem('userPurchases') || '[]');
          const newPurchase = {
            ...orderData,
            purchaseDate: new Date().toISOString(),
            transactionId: orderData.transactionId,
            paymentMethod: 'PhonePe'
          };
          purchases.push(newPurchase);
          localStorage.setItem('userPurchases', JSON.stringify(purchases));
          
          // Clear cart if it was a cart purchase
          if (orderData.clearCart) {
            // Trigger cart clear in parent component
            window.dispatchEvent(new CustomEvent('clearCart'));
          }
          
          // Clear pending order
          localStorage.removeItem('pendingOrder');
          
          // Redirect to success page after 3 seconds
          setTimeout(() => {
            navigate('/', { replace: true });
          }, 3000);
        } else {
          setStatus('failed');
          setMessage('Payment failed or was cancelled');
          
          // Redirect to checkout after 3 seconds
          setTimeout(() => {
            navigate('/checkout', { replace: true });
          }, 3000);
        }
      } catch (error) {
        setStatus('error');
        setMessage('Error checking payment status: ' + error.message);
      }
    };

    checkPaymentStatus();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        {status === 'processing' && (
          <>
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Processing Payment</h2>
            <p className="text-gray-600">{message}</p>
          </>
        )}
        
        {status === 'success' && (
          <>
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-green-600 mb-4">Payment Successful!</h2>
            <p className="text-gray-600 mb-4">{message}</p>
            <p className="text-sm text-gray-500">Redirecting to home page...</p>
          </>
        )}
        
        {status === 'failed' && (
          <>
            <div className="text-6xl mb-4">❌</div>
            <h2 className="text-2xl font-bold text-red-600 mb-4">Payment Failed</h2>
            <p className="text-gray-600 mb-4">{message}</p>
            <p className="text-sm text-gray-500">Redirecting to checkout...</p>
          </>
        )}
        
        {status === 'error' && (
          <>
            <div className="text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-yellow-600 mb-4">Error</h2>
            <p className="text-gray-600 mb-4">{message}</p>
            <button 
              onClick={() => navigate('/checkout')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors"
            >
              Back to Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default PaymentCallback;