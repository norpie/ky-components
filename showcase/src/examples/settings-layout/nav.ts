import type { SettingsGroup } from 'ky-components';
import {
	BellIcon,
	BuildingsIcon,
	CalendarBlankIcon,
	ChatCircleIcon,
	ClockCounterClockwiseIcon,
	CreditCardIcon,
	ExportIcon,
	PrinterIcon,
	SlidersHorizontalIcon,
	UsersIcon
} from 'phosphor-svelte';

const general = '/examples/settings-layout/General';

/** The pages of both examples. Every link leads to the General example, which has the only page. */
export const groups: SettingsGroup[] = [
	{ links: [{ href: general, label: 'General', icon: SlidersHorizontalIcon, active: true }] },
	{
		label: 'Workspace',
		links: [
			{ href: general, label: 'Members', icon: UsersIcon, count: 4 },
			{ href: general, label: 'Locations', icon: BuildingsIcon },
			{
				href: general,
				label: 'Billing',
				icon: CreditCardIcon,
				count: '1 unpaid',
				countTone: 'attention'
			}
		]
	},
	{
		label: 'Bookings',
		links: [
			{ href: general, label: 'Opening hours', icon: CalendarBlankIcon },
			{ href: general, label: 'Reminders', icon: BellIcon },
			{ href: general, label: 'Message texts', icon: ChatCircleIcon },
			{ href: general, label: 'Printing', icon: PrinterIcon }
		]
	},
	{
		label: 'Records',
		links: [
			{ href: general, label: 'Exports', icon: ExportIcon },
			{ href: general, label: 'Past changes', icon: ClockCounterClockwiseIcon }
		]
	}
];
