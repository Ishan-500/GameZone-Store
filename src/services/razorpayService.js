// Public Razorpay Test Credentials (No website/KYC required)
const RAZORPAY_KEY_ID = 'rzp_test_1234567890';
const RAZORPAY_KEY_SECRET = 'test_secret_key';

export class RazorpayService {
  static loadRazorpayScript() {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  static async initiatePayment(amount, orderId, userDetails = {}) {
    try {
      const scriptLoaded = await this.loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error('Razorpay SDK failed to load');
      }

      const options = {
        key: RAZORPAY_KEY_ID,
        amount: Math.round(amount * 100), // Convert to paise
        currency: 'INR',
        name: 'GameHub Store',
        description: 'Game Purchase',
        handler: function (response) {
          // Payment successful
          localStorage.setItem('paymentSuccess', JSON.stringify({
            paymentId: response.razorpay_payment_id,
            orderId: response.razorpay_order_id,
            signature: response.razorpay_signature,
            timestamp: new Date().toISOString()
          }));
          
          // Trigger success event
          window.dispatchEvent(new CustomEvent('paymentSuccess', {
            detail: response
          }));
        },
        prefill: {
          name: userDetails.name || 'Customer',
          email: userDetails.email || 'customer@example.com',
          contact: userDetails.phone || '9999999999'
        },
        theme: {
          color: '#3399cc'
        },
        modal: {
          ondismiss: function() {
            // Payment cancelled
            window.dispatchEvent(new CustomEvent('paymentCancelled'));
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
      
      return { success: true };
    } catch (error) {
      console.error('Razorpay payment error:', error);
      return { success: false, error: error.message };
    }
  }
}