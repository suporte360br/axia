// CAPTCHA do login (Cloudflare Turnstile). Chave pública do site; vazia = CAPTCHA desligado.
// Ao preencher, ligar também o CAPTCHA no Supabase (Auth > Attack Protection) com a chave secreta.
const TURNSTILE_SITEKEY = '0x4AAAAAAGwlCSzI6Qht24Pv';
const TURNSTILE = 'https://challenges.cloudflare.com';
const CAPTCHA_HTML = TURNSTILE_SITEKEY ? `<div class="cf-turnstile" data-sitekey="${TURNSTILE_SITEKEY}" data-language="pt-br" data-size="flexible"></div>` : '';
const CAPTCHA_JS = TURNSTILE_SITEKEY ? `<script src="${TURNSTILE}/turnstile/v0/api.js" async defer></script>` : '';
module.exports = { TURNSTILE_SITEKEY, TURNSTILE, CAPTCHA_HTML, CAPTCHA_JS };
