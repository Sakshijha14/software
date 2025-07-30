module.exports = {
  extends: [
    'eslint:recommended',
    'plugin:react/recommended'
  ],
  plugins: ['react'],
  rules: {
    'react/no-unescaped-entities': 'warn'
  },
  settings: {
    react: {
      version: 'detect'
    }
  }
};
