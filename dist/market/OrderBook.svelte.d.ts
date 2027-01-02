import { type Snippet } from 'svelte';
import type { BookLevel, BookSide } from './types.js';
declare function $$render<P extends number | bigint = number, A extends number | bigint = P>(): {
    props: {
        /** Best first, as are `bids`. */
        asks: BookLevel<P, A>[];
        bids: BookLevel<P, A>[];
        formatPrice: (price: P) => string;
        /** Formats an amount and a running total alike. */
        formatAmount: (amount: A) => string;
        priceLabel?: string;
        amountLabel?: string;
        totalLabel?: string;
        /** The row between the two sides: the spread, a last or mark price. */
        middle: Snippet;
        /** Picking a level. An ask picks `buy`. Without it the rows are not buttons. */
        onselect?: (side: BookSide, level: BookLevel<P, A>) => void;
        class?: string;
    };
    exports: {};
    bindings: "";
    slots: {};
    events: {};
};
declare class __sveltets_Render<P extends number | bigint = number, A extends number | bigint = P> {
    props(): ReturnType<typeof $$render<P, A>>['props'];
    events(): ReturnType<typeof $$render<P, A>>['events'];
    slots(): ReturnType<typeof $$render<P, A>>['slots'];
    bindings(): "";
    exports(): {};
}
interface $$IsomorphicComponent {
    new <P extends number | bigint = number, A extends number | bigint = P>(options: import('svelte').ComponentConstructorOptions<ReturnType<__sveltets_Render<P, A>['props']>>): import('svelte').SvelteComponent<ReturnType<__sveltets_Render<P, A>['props']>, ReturnType<__sveltets_Render<P, A>['events']>, ReturnType<__sveltets_Render<P, A>['slots']>> & {
        $$bindings?: ReturnType<__sveltets_Render<P, A>['bindings']>;
    } & ReturnType<__sveltets_Render<P, A>['exports']>;
    <P extends number | bigint = number, A extends number | bigint = P>(internal: unknown, props: ReturnType<__sveltets_Render<P, A>['props']> & {}): ReturnType<__sveltets_Render<P, A>['exports']>;
    z_$$bindings?: ReturnType<__sveltets_Render<any, any>['bindings']>;
}
declare const OrderBook: $$IsomorphicComponent;
type OrderBook<P extends number | bigint = number, A extends number | bigint = P> = InstanceType<typeof OrderBook<P, A>>;
export default OrderBook;
