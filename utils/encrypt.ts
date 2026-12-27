import { requestSignature } from '#shared/signature'

export const encryptReq = (path: string) => {
  const timestamp = Date.now()
  const key = useRuntimeConfig().public.apiEncryptKey
  return `${timestamp}:${requestSignature(path, timestamp, key)}`
}
