/** One application in a `ServiceSwitcher`, reached at its own subdomain. */
export interface Service {
    id: string;
    name: string;
    subdomain: string;
}
/** K/Y's applications, for a `ServiceSwitcher`. */
export declare const services: readonly Service[];
/** The parts of a `Location` or `URL` that a service link is built from. */
export type PageLocation = Pick<Location, 'protocol' | 'hostname' | 'port'>;
/**
 * The service's URL on the current page's parent domain, or `null` when the page is not on a
 * service subdomain. A host needs at least three labels: `myhost.local` has only a one-label
 * parent, which no sibling service can live under.
 */
export declare function serviceUrl(service: Service, location: PageLocation): string | null;
/**
 * Where to send the browser to sign in and come back to `page`. `authOrigin` is the sign-in
 * service's origin. Left out or empty, as a build variable that isn't set, it is `auth` on the
 * page's parent domain, found as `serviceUrl` does; `null` means sign-in is off. The result is
 * `null` when sign-in is off or no origin can be derived. A page on a bare domain under a two-part
 * suffix, such as `shop.co.uk`, must pass the origin.
 */
export declare function signInUrl(page: PageLocation & Pick<Location, 'href'>, authOrigin?: string | null): string | null;
/**
 * The address that signs out, with `authOrigin` as in `signInUrl`. Post to it from a form, as
 * following a link doesn't sign out. A hidden `return` field says where to go afterwards.
 */
export declare function signOutUrl(page: PageLocation, authOrigin?: string | null): string | null;
