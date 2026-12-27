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
