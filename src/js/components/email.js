const emailAddress = 'meuzishun@gmail.com';

// Copies text to the clipboard, falling back to a hidden text box where
// the Clipboard API isn't available (older browsers, non-HTTPS pages).
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'absolute';
  field.style.left = '-9999px';
  document.body.appendChild(field);
  field.select();
  const copied = document.execCommand('copy');
  field.remove();
  if (!copied) throw new Error('Copy failed');
}

// The address as plain, selectable text with a Copy button, for visitors
// whose mail app doesn't open from a mailto link.
function createEmailRow() {
  const row = document.createElement('div');
  row.classList.add('email-row');

  const address = document.createElement('a');
  address.classList.add('email-address');
  address.href = `mailto:${emailAddress}`;
  address.textContent = emailAddress;
  row.appendChild(address);

  const copyButton = document.createElement('button');
  copyButton.type = 'button';
  copyButton.classList.add('copy-button');
  copyButton.textContent = 'Copy';
  copyButton.setAttribute('aria-label', 'Copy email address');
  row.appendChild(copyButton);

  // Announces the result to screen readers.
  const status = document.createElement('span');
  status.classList.add('visually-hidden');
  status.setAttribute('role', 'status');
  row.appendChild(status);

  let resetTimer;
  copyButton.addEventListener('click', async () => {
    let message;
    try {
      await copyText(emailAddress);
      message = 'Copied!';
    } catch {
      message = 'Copy failed';
    }
    copyButton.textContent = message;
    status.textContent =
      message === 'Copied!' ? 'Email address copied' : message;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      copyButton.textContent = 'Copy';
      status.textContent = '';
    }, 2000);
  });

  return row;
}

export { emailAddress, createEmailRow };
