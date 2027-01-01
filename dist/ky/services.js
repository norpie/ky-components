/** K/Y's applications, for a `ServiceSwitcher`. */
export const services = [
    { id: 'bi', name: 'BI', subdomain: 'bi' },
    { id: 'assets', name: 'Assets', subdomain: 'assets' },
    { id: 'exchange', name: 'Exchange', subdomain: 'exchange' },
    { id: 'legal', name: 'Legal', subdomain: 'legal' }
];
function isIpAddress(hostname) {
    return hostname.includes(':') || /^\d+(\.\d+){3}$/.test(hostname);
}
function siblingOrigin(subdomain, location) {
    const { protocol, hostname, port } = location;
    if (isIpAddress(hostname))
        return null;
    const labels = hostname.split('.');
    if (labels.length < 3 || labels.some((label) => label === ''))
        return null;
    const parent = labels.slice(1).join('.');
    return `${protocol}//${subdomain}.${parent}${port ? `:${port}` : ''}`;
}
/**
 * The service's URL on the current page's parent domain, or `null` when the page is not on a
 * service subdomain. A host needs at least three labels: `myhost.local` has only a one-label
 * parent, which no sibling service can live under.
 */
export function serviceUrl(service, location) {
    const origin = siblingOrigin(service.subdomain, location);
    return origin === null ? null : `${origin}/`;
}
function authUrl(path, page, authOrigin) {
    if (authOrigin === null)
        return null;
    const origin = authOrigin ? authOrigin.replace(/\/+$/, '') : siblingOrigin('auth', page);
    return origin === null ? null : `${origin}${path}`;
}
/**
 * Where to send the browser to sign in and come back to `page`. `authOrigin` is the sign-in
 * service's origin. Left out or empty, as a build variable that isn't set, it is `auth` on the
 * page's parent domain, found as `serviceUrl` does; `null` means sign-in is off. The result is
 * `null` when sign-in is off or no origin can be derived. A page on a bare domain under a two-part
 * suffix, such as `shop.co.uk`, must pass the origin.
 */
export function signInUrl(page, authOrigin) {
    return authUrl(`/login?return=${encodeURIComponent(page.href)}`, page, authOrigin);
}
/**
 * The address that signs out, with `authOrigin` as in `signInUrl`. Post to it from a form, as
 * following a link doesn't sign out. A hidden `return` field says where to go afterwards.
 */
export function signOutUrl(page, authOrigin) {
    return authUrl('/logout', page, authOrigin);
}
