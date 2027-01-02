// CSS transitions, so that one that is interrupted turns round and bits-ui waits for the one out
// before it removes the element. Under reduced motion only the fade is left.
/** A menu, popover, list or tooltip: a fade and a short way from the trigger's side. */
export const popupMotion = [
    'transition-[opacity,translate] duration-fast ease-enter starting:opacity-0',
    'data-[state=closed]:opacity-0 data-[state=closed]:duration-instant data-[state=closed]:ease-leave',
    'motion-reduce:transition-opacity',
    'motion-safe:data-[side=bottom]:starting:-translate-y-[0.25rem]',
    'motion-safe:data-[side=bottom]:data-[state=closed]:-translate-y-[0.25rem]',
    'motion-safe:data-[side=top]:starting:translate-y-[0.25rem]',
    'motion-safe:data-[side=top]:data-[state=closed]:translate-y-[0.25rem]',
    'motion-safe:data-[side=right]:starting:-translate-x-[0.25rem]',
    'motion-safe:data-[side=right]:data-[state=closed]:-translate-x-[0.25rem]',
    'motion-safe:data-[side=left]:starting:translate-x-[0.25rem]',
    'motion-safe:data-[side=left]:data-[state=closed]:translate-x-[0.25rem]'
].join(' ');
export const scrimMotion = [
    'transition-opacity duration-base ease-enter starting:opacity-0',
    'data-[state=closed]:opacity-0 data-[state=closed]:duration-fast data-[state=closed]:ease-leave'
].join(' ');
export const dialogMotion = [
    'transition-[opacity,scale] duration-base ease-enter starting:opacity-0',
    'data-[state=closed]:opacity-0 data-[state=closed]:duration-fast data-[state=closed]:ease-leave',
    'motion-reduce:transition-opacity motion-safe:starting:scale-97 motion-safe:data-[state=closed]:scale-97'
].join(' ');
