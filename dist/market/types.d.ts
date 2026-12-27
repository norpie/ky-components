/**
 * One price level of an order book. `price` is whatever unit the host's formatter reads.
 * Use `bigint` for values past 2^53, such as minor units at a large scale; `OrderBook`
 * sums the totals in the amount's type, so bigint amounts total exactly.
 */
export interface BookLevel<P extends number | bigint = number, A extends number | bigint = P> {
    price: P;
    amount: A;
    /** A short marker drawn beside the price, such as who is quoting the level. */
    tag?: string;
}
/** The side a picked level trades on: picking an ask buys. */
export type BookSide = 'buy' | 'sell';
