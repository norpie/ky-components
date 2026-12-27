import { mount } from 'svelte';
import './app.css';
import App from './App.svelte';
import { libraryTheme } from './libraryTheme.svelte.js';

libraryTheme.set(libraryTheme.current);
mount(App, { target: document.getElementById('app')! });
