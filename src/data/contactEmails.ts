export const CONTACT_EMAILS = [
  'ganaelala@gmail.com',
  'nohabadrynhy0@gmail.com',
  'Jana.mamdouh2007007@gmail.com',
  'redagana836@gmail.com',
] as const;

export async function copyEmailAddress(email: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(email);
      return true;
    }
  } catch {
    // Fallback below when Clipboard API is restricted in embedded frames
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = email;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
