import { mount } from 'svelte';
import favicon from 'ky-components/ky/favicon.svg';
import './app.css';
import App from './App.svelte';
import { libraryTheme } from './libraryTheme.svelte.js';

document.querySelector<HTMLLinkElement>('link[rel=icon]')!.href = favicon;
libraryTheme.set(libraryTheme.current);
mount(App, { target: document.getElementById('app')! });
