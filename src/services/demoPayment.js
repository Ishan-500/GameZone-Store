// Demo Payment Service - No registration required
export class DemoPaymentService {
  static async initiatePayment(amount, orderId) {
    return new Promise((resolve) => {
      // Create payment modal
      const modal = document.createElement('div');
      modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0,0,0,0.8); z-index: 10000; display: flex;
        align-items: center; justify-content: center;
      `;
      
      modal.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 15px; max-width: 400px; text-align: center;">
          <h3 style="color: #333; margin-bottom: 20px;">💳 Demo Payment</h3>
          <p style="color: #666; margin-bottom: 20px;">Amount: ₹${amount.toFixed(2)}</p>
          <p style="color: #888; font-size: 14px; margin-bottom: 30px;">
            This is a demo payment. No real money will be charged.
          </p>
          <div style="display: flex; gap: 10px; justify-content: center;">
            <button id="paySuccess" style="
              background: #28a745; color: white; border: none; padding: 12px 24px;
              border-radius: 8px; cursor: pointer; font-weight: bold;
            ">✅ Pay Now</button>
            <button id="payCancel" style="
              background: #dc3545; color: white; border: none; padding: 12px 24px;
              border-radius: 8px; cursor: pointer; font-weight: bold;
            ">❌ Cancel</button>
          </div>
        </div>
      `;
      
      document.body.appendChild(modal);
      
      // Handle payment success
      modal.querySelector('#paySuccess').onclick = () => {
        document.body.removeChild(modal);
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('paymentSuccess', {
            detail: {
              paymentId: 'demo_' + Date.now(),
              orderId: orderId,
              amount: amount
            }
          }));
        }, 1000);
      };
      
      // Handle payment cancel
      modal.querySelector('#payCancel').onclick = () => {
        document.body.removeChild(modal);
        window.dispatchEvent(new CustomEvent('paymentCancelled'));
      };
      
      resolve({ success: true });
    });
  }
}