declare module '@apollo/server/express4' {
	// Minimal typing to satisfy TS. Adjust if you want stricter types.
	import type { RequestHandler } from 'express';
	export function expressMiddleware(server: any, options?: any): RequestHandler;
	export default expressMiddleware;
}
