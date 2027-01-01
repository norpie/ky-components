import { type Service } from './services.js';
interface Props {
    /** The id of the service this page belongs to, from `services`. */
    current: string;
    /** The services the menu lists, in order. */
    services: readonly Service[];
    /** The suite's name, shown in front of every service's; empty for none. */
    brand: string;
    /** On a phone and a touch screen the menu is a sheet at the bottom of the window. */
    sheet?: boolean;
    /** Whether Back closes the sheet. */
    history?: boolean;
    /** Of the sheet's close button, which shows when it has the keyboard focus. */
    closeLabel?: string;
    class?: string;
}
declare const ServiceSwitcher: import("svelte").Component<Props, {}, "">;
type ServiceSwitcher = ReturnType<typeof ServiceSwitcher>;
export default ServiceSwitcher;
