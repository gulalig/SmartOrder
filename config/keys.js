if (process.env.NODE_ENV === 'production') {
  export default await import('./keys.prod.js')
} else {
  export default await import('./keys.dev.js')
}