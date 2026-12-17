export default function debounce<T extends (...args: any[]) => any>(func: T, wait: number): T {
    let timeout: number | undefined;

    return function(...args: Parameters<T>) {
        const later = () => {
            timeout = undefined;
            func(...args);
        };

        clearTimeout(timeout);
        timeout = window.setTimeout(later, wait) as unknown as number;

        return;
    } as T;
}