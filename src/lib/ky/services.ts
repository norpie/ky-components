/** One application in a `ServiceSwitcher`, reached at its own subdomain. */
export interface Service {
	id: string;
	name: string;
	subdomain: string;
}

/** K/Y's applications, for a `ServiceSwitcher`. */
export const services: readonly Service[] = [
	{ id: 'bi', name: 'BI', subdomain: 'bi' },
	{ id: 'assets', name: 'Assets', subdomain: 'assets' },
	{ id: 'exchange', name: 'Exchange', subdomain: 'exchange' },
	{ id: 'legal', name: 'Legal', subdomain: 'legal' }
];

/** The parts of a `Location` or `URL` that a service link is built from. */
export type PageLocation = Pick<Location, 'protocol' | 'hostname' | 'port'>;

function isIpAddress(hostname: string): boolean {
	return hostname.includes(':') || /^\d+(\.\d+){3}$/.test(hostname);
}

/**
 * The service's URL on the current page's parent domain, or `null` when the page is not on a
 * service subdomain. A host needs at least three labels: `myhost.local` has only a one-label
 * parent, which no sibling service can live under.
 */
export function serviceUrl(service: Service, location: PageLocation): string | null {
	const { protocol, hostname, port } = location;
	if (isIpAddress(hostname)) return null;
	const labels = hostname.split('.');
	if (labels.length < 3 || labels.some((label) => label === '')) return null;
	const parent = labels.slice(1).join('.');
	return `${protocol}//${service.subdomain}.${parent}${port ? `:${port}` : ''}/`;
}
