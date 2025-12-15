// Type declarations for @polka/parse
// Provides middleware functions for Polka, e.g., JSON body parsing
declare module '@polka/parse' {
  // json() middleware parses incoming JSON request bodies and attaches them to req.body
  function json(): any;
  export { json };
}
