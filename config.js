/* SETTINGS FOR PAYMENT AND THE AI ASSISTANT.
   Both use the small server in the payment-server folder. See SETUP.txt. */
const CONFIG = {
  payServer: '',        // your Worker's address. Empty = the app is free for everyone.
  askServer: '',        // the same address turns on AI answers. Empty = the assistant still answers
                        // questions about a person's own records and how the app works, offline.
  pushServer: '',       // your message server's address. It sends the daily message. See message-server/SETUP.txt.
  price: 1000,          // shown on the pay screen. The Worker decides what is really charged.
  support: ''           // your WhatsApp number or email, shown if someone has a payment problem
};
