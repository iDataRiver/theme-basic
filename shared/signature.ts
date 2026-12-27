import { md5 } from '@noble/hashes/legacy.js'
import { bytesToHex, utf8ToBytes } from '@noble/hashes/utils.js'

export function md5Hex(value: string) {
  return bytesToHex(md5(utf8ToBytes(value))).toUpperCase()
}

// The existing client and API use these three fields in alphabetical order.
export function requestSignature(path: string, timestamp: number | string, key: string) {
  return md5Hex(`_t=${timestamp}path=${path}secret=${key}`)
}
