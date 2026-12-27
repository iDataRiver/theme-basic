import { translate } from 'google-translate-v9'

// language-translate passes its proxy agent as the third argument to the v8 API.
export default function translateText(text, options, fetchOptions) {
  return translate(text, { ...options, fetchOptions })
}
