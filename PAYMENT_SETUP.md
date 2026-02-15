# Real PhonePe Payment Setup

## ⚠️ IMPORTANT: To enable real payments, you need:

### 1. PhonePe Business Account
- Visit: https://business.phonepe.com/
- Register your business
- Complete KYC verification
- Get approved for payment gateway

### 2. Update Merchant Credentials
In `src/services/phonepeService.js`, replace:
```javascript
const MERCHANT_ID = 'YOUR_ACTUAL_MERCHANT_ID';
const SALT_KEY = 'YOUR_ACTUAL_SALT_KEY';
```

### 3. Current Status
- ✅ Real payment flow implemented
- ✅ INR currency conversion (1 USD = ₹83)
- ✅ 18% GST calculation
- ✅ Payment confirmation dialog
- ⚠️ Need real merchant credentials

### 4. Test vs Production
- **Test**: Uses sandbox with fake money
- **Production**: Uses real PhonePe API with real money

### 5. Payment Flow
1. Add games to cart
2. Click "Pay with PhonePe"
3. Confirm real payment
4. Enter phone number
5. Redirect to PhonePe
6. Complete payment with UPI/Card
7. Return with success/failure

## 🚨 WARNING
Current setup will attempt real payments but will fail without valid merchant credentials.