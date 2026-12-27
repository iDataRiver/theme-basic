export default defineEventHandler((event) => {
  const { host } = new URL(useRuntimeConfig(event).public.i18n.baseUrl)
  setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: */order',
    '',
    `Sitemap: https://${host}/sitemap.xml`,
  ].join('\n')
})
