export const config = {
  port: process.env.PORT || 3000,
  dataFile: process.env.DATA_FILE || './data/books.json',
  nodeEnv: process.env.NODE_ENV || 'development'
};

