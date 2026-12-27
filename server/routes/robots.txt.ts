export default defineEventHandler((event) => {
  setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: */order',
    '',
    `Sitemap: https://${getRequestHost(event)}/sitemap.xml`,
  ].join('\n')
})
