import { type Service } from './services.js';
interface Props {
    /** The id of the service this page belongs to, from `services`. */
    current: string;
    /** The services the menu lists, in order. */
    services: readonly Service[];
    /** The suite's name, shown in front of every service's; empty for none. */
    brand: string;
    class?: string;
}
declare const ServiceSwitcher: import("svelte").Component<Props, {}, "">;
type ServiceSwitcher = ReturnType<typeof ServiceSwitcher>;
export default ServiceSwitcher;
