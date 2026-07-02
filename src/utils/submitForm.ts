import axios from 'axios'

export class FormNotConfiguredError extends Error {}

export async function submitForm(
  endpoint: string | undefined,
  data: FormData,
  accessKey?: string,
): Promise<void> {
  if (!endpoint) {
    throw new FormNotConfiguredError(
      'This form is not configured yet. Please contact us directly via WhatsApp or email.',
    )
  }

  // Web3Forms routes submissions by an "access_key" field rather than a unique
  // endpoint URL per form, so attach it here when one is configured.
  if (accessKey) {
    data.append('access_key', accessKey)
  }

  await axios.post(endpoint, data, {
    headers: { Accept: 'application/json' },
  })
}
