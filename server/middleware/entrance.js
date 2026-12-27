import { md5Hex } from '#shared/signature'

const wrapMapi = async (event) => {
  const mapis = [
    '/api/merchant/basicInfo',
    '/api/merchant/info',
    '/api/order/info',
    '/api/order/add',
    '/api/order/pay',
    '/api/order/search',
  ]

  const purePath = event.path.split('?')[0]
  const isMapi = mapis.includes(purePath)
  const config = useRuntimeConfig(event)

  if (isMapi) {
    const requestOptions = {
      method: event.method,
      headers: {
        'Authorization': `Bearer ${config.idatariverMerchantSecret}`,
        'x-idr-locale': getHeader(event, 'X-Idr-Locale'),
        'Referer': getHeader(event, 'Referer'),
        'User-Agent': getHeader(event, 'User-Agent'),
      },
      credentials: 'include',
    }
    if (event.method == 'POST') {
      const body = await readBody(event)
      requestOptions.headers['content-type'] = 'application/json'
      requestOptions.body = JSON.stringify(body)
    }

    // use post method for pay
    if (purePath == '/api/order/pay') {
      requestOptions.method = 'POST'
      requestOptions.headers['content-type'] = 'application/json'
      requestOptions.headers['x-idr-locale'] = getQuery(event).locale
      requestOptions.body = JSON.stringify(getQuery(event))
    }

    event.idatariverReq = {
      url: `${config.public.idatariverServer.replace(/\/+$/, '')}${event.path.replace(/^\/api\//, '/mapi/')}`,
      requestOptions: requestOptions,
    }

    // custom mapi cache rule
    if (['/api/merchant/basicInfo', '/api/merchant/info'].includes(purePath)) {
      event.idatariverReq.cacheKey = `${purePath}-${getHeader(event, 'X-Idr-Locale')}` // without query params
    } else if (['/api/order/search'].includes(purePath)) {
      event.idatariverReq.cacheKey = event.path // with query params
    }

    // prevent cacheKey too long, then cacheKey maybe invalid.
    if (event.idatariverReq.cacheKey) {
      event.idatariverReq.cacheKey = md5Hex(event.idatariverReq.cacheKey)
    }

  }
}

export default defineEventHandler(async (event) => {
  if (!event.path.startsWith('/api/')) {
    const { i18n } = useRuntimeConfig(event).public
    // The Worker URL keeps the public origin even behind a preview proxy.
    i18n.baseUrl ||= event.context.cloudflare?.url?.origin || getRequestURL(event).origin
    updateSiteConfig(event, { url: i18n.baseUrl })
    return
  }
  await wrapMapi(event)
})
