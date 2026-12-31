// A stand-in for https://oauth2.googleapis.com/tokeninfo, for test builds of
// foxy_server. It accepts tokens of the form "e2e:<email>".
import { createServer } from 'node:http';

const { PORT, CLIENT_ID } = process.env;
const TOKEN_PREFIX = 'e2e:';

createServer((request, response) => {
    const url = new URL(request.url ?? '/', 'http://127.0.0.1');
    const reply = (status: number, body: object) => {
        response.writeHead(status, { 'Content-Type': 'application/json' });
        response.end(JSON.stringify(body));
    };

    if (url.pathname === '/health') {
        return reply(200, {});
    }
    const token = url.searchParams.get('id_token') ?? '';
    if (url.pathname !== '/tokeninfo' || !token.startsWith(TOKEN_PREFIX)) {
        return reply(400, { error: 'invalid_token' });
    }
    const email = token.slice(TOKEN_PREFIX.length);
    return reply(200, {
        aud: CLIENT_ID,
        sub: email,
        email,
        email_verified: 'true',
        name: 'E2E Shopper',
        given_name: 'E2E',
        family_name: 'Shopper',
    });
}).listen(Number(PORT), '127.0.0.1');
