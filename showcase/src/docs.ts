export const groups = [
	'Actions',
	'Structure',
	'Navigation',
	'Forms',
	'Data',
	'Feedback',
	'Helpers'
] as const;

export type Group = (typeof groups)[number];

export interface ExampleRef {
	/** File name under `examples/<slug>/`, without the extension. */
	file: string;
	title: string;
	note?: string;
}

export interface Doc {
	slug: string;
	name: string;
	group: Group;
	summary: string;
	/** Component names in `virtual:ky-props` whose props are tabulated. */
	components: string[];
	examples: ExampleRef[];
}

export const docs: Doc[] = [
	{
		slug: 'button',
		name: 'Button',
		group: 'Actions',
		summary:
			'The standard action. It carries no width and no margin, so the caller places it with `class`.',
		components: ['Button'],
		examples: [
			{ file: 'Variants', title: 'Variants', note: 'Buy and sell are the order-side fills.' },
			{ file: 'Disabled', title: 'Disabled' },
			{ file: 'WithIcon', title: 'With an icon' },
			{
				file: 'ClassOverride',
				title: 'Class override',
				note: 'A utility passed as `class` wins over the base through `cn()`.'
			}
		]
	}
];

export function docBySlug(slug: string): Doc | undefined {
	return docs.find((doc) => doc.slug === slug);
}
