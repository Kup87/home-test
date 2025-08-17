// Users
export const CREDENTIALS = {
  validUser: {
    username: process.env.USERNAME!, 
    password: process.env.PASSWORD!,
  },
  invalidUser: {
    username: 'wrongUser',
    password: 'wrongPass',
  },
};

//Routes
export const ROUTES = {
  home: '/home',
  login: '/login',
  checkout: '/checkout',
  grid: '/grid',
  search: '/search',
};
