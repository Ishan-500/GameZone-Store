import CryptoJS from 'crypto-js';
import axios from 'axios';

// WARNING: Replace with your actual PhonePe merchant credentials
// Get these from: https://business.phonepe.com/
const PHONEPE_HOST = 'https://api.phonepe.com/apis/hermes';
const MERCHANT_ID = 'YOUR_ACTUAL_MERCHANT_ID'; // Replace with real merchant ID
const SALT_KEY = 'YOUR_ACTUAL_SALT_KEY'; // Replace with real salt key
const SALT_INDEX = 1;

// Sandbox for testing (comment out for production)
// const PHONEPE_HOST = 'https://api-preprod.phonepe.com/apis/pgsandbox';
// const MERCHANT_ID = 'PGTESTPAYUAT';
// const SALT_KEY = '099eb0cd-02cf-4e2a-8aca-3e6c6aff0399';

export class PhonePeService {
  static generateTransactionId() {
    return 'TXN' + Date.now() + Math.random().toString(36).substr(2, 9);
  }

  static generateChecksum(payload, endpoint) {
    const string = payload + endpoint + SALT_KEY;
    const sha256 = CryptoJS.SHA256(string);
    return sha256.toString(CryptoJS.enc.Hex) + '###' + SALT_INDEX;
  }

  static async initiatePayment(amount, orderId, userPhone = '9999999999') {
    try {
      // Validate inputs
      if (!amount || amount <= 0) {
        throw new Error('Invalid amount');
      }
      if (!userPhone || userPhone.length !== 10) {
        throw new Error('Valid 10-digit phone number required');
      }
      
      const transactionId = this.generateTransactionId();
      
      const paymentPayload = {
        merchantId: MERCHANT_ID,
        merchantTransactionId: transactionId,
        merchantUserId: 'MUID' + Date.now(),
        amount: Math.round(amount * 100), // Convert to paise
        redirectUrl: `${window.location.origin}/payment/callback`,
        redirectMode: 'POST',
        callbackUrl: `${window.location.origin}/payment/callback`,
        mobileNumber: userPhone,
        paymentInstrument: {
          type: 'PAY_PAGE'
        }
      };

      const payload = btoa(JSON.stringify(paymentPayload));
      const checksum = this.generateChecksum(payload, '/pg/v1/pay');

      const response = await axios.post(
        `${PHONEPE_HOST}/pg/v1/pay`,
        {
          request: payload
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'X-VERIFY': checksum
          }
        }
      );

      if (response.data.success) {
        return {
          success: true,
          paymentUrl: response.data.data.instrumentResponse.redirectInfo.url,
          transactionId: transactionId
        };
      } else {
        throw new Error(response.data.message || 'Payment initiation failed');
      }
    } catch (error) {
      console.error('PhonePe payment error:', error);
      return {
        success: false,
        error: error.message || 'Payment initiation failed'
      };
    }
  }

  static async checkPaymentStatus(transactionId) {
    try {
      const endpoint = `/pg/v1/status/${MERCHANT_ID}/${transactionId}`;
      const checksum = this.generateChecksum('', endpoint);

      const response = await axios.get(
        `${PHONEPE_HOST}${endpoint}`,
        {
          headers: {
            'Content-Type': 'application/json',
            'X-VERIFY': checksum,
            'X-MERCHANT-ID': MERCHANT_ID
          }
        }
      );

      return response.data;
    } catch (error) {
      console.error('Payment status check error:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}