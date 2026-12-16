import { networkInterfaces } from 'node:os'
import { defineConfig } from 'vite'

// Give loopback visitors a phone-accessible address when running the local demo.
function localAddress(server) {
  server.middlewares.use('/plantlens-lan', (_, response) => {
    const addresses = Object.values(networkInterfaces()).flat()
    const lan = addresses.find(
      (a) =>
        a.family === 'IPv4' &&
        !a.internal &&
        /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a.address),
    )
    response.end(lan?.address || '')
  })
}
export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'lan',
      configureServer: localAddress,
      configurePreviewServer: localAddress,
    },
  ],
})
