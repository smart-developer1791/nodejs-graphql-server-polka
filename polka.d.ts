// Type declarations for Polka framework
// Minimal types for Polka HTTP server with routing and middleware support

declare module 'polka' {
  import type { Server } from 'http';

  // Handler function for HTTP requests
  type Handler = (req: any, res: any) => void;

  // Polka application interface
  interface PolkaApp {
    // Define a GET route with one or more handlers
    get(path: string, ...handlers: Handler[]): PolkaApp;

    // Define a POST route with one or more handlers
    post(path: string, ...handlers: Handler[]): PolkaApp;

    // Add middleware globally or for a specific path
    use(pathOrHandler?: string | Handler, ...handlers: Handler[]): PolkaApp;

    // Start listening on the specified port
    listen(port: number, callback?: () => void): Server;
  }

  // Factory function to create a new Polka app
  function polka(): PolkaApp;
  export default polka;
}
