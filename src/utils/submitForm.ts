import axios from 'axios'

export async function submitForm(endpoint: string | undefined, data: FormData): Promise<void> {
  if (!endpoint) {
    throw new Error(
      'This form is not configured yet. Please contact us directly via WhatsApp or email.',
    )
  }

  await axios.post(endpoint, data, {
    headers: { Accept: 'application/json' },
  })
}
