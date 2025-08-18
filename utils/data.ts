// Users
export const CREDENTIALS = {
  validUser: {
    username: process.env.USERNAME!, 
    password: process.env.PASSWORD!,
    fullName: 'John Doe',
    email: 'johndoe19@testmail.com'
  },
  invalidUser: {
    username: 'wrongUser',
    password: 'wrongPass',
  },
};

//Billing Address
export const BILLING_ADDRESS = {
  fullAddress: '123 Main Street',
  city: 'Springfield',
  state: 'Illinois',
  zipCode: '62701'

}

//Credit Card
export const CREDIT_CARD = {
  nameOnCard: 'John Doe',
  cardNumber: '4111111111111111',
  expMonth: 'December',
  expYear: '2030',
  cvv: '123',
};


//Routes
export const ROUTES = {
  home: '/home',
  login: '/login',
  form: '/checkout',
  grid: '/grid',
  search: '/search',
};
