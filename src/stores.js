import { browser } from "$app/env";
import { derived, readable, writable } from "svelte/store";
import { mobileVW } from "./styles/_export.module.scss";

export const windowInnerWidth = readable(browser ? window.innerWidth : 0, (set) => {
    if (browser) {
        const handleResize = () => { set(window.innerWidth); };
        window.addEventListener('resize', handleResize);
        return () => { window.removeEventListener('resize', handleResize); };
    }
});

export const windowInneHeighth = readable(browser ? window.innerHeight : 0, (set) => {
    if (browser) {
        const handleResize = () => { set(window.innerHeight); };
        window.addEventListener('resize', handleResize);
        return () => { window.removeEventListener('resize', handleResize); };
    }
});

export const isMobile = derived(windowInnerWidth, ($windowInnerWidth) => {
    return $windowInnerWidth <= parseInt(mobileVW.replace("px", ""));
});

export const showLoadShadow = writable(false);
