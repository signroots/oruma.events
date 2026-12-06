import {
    useLocation,
    useNavigate,
    useSearchParams as useRRSearchParams,
    useParams as useRRParams,
} from "react-router-dom";

export function usePathname(): string {
    return useLocation().pathname;
}

export function useRouter() {
    const navigate = useNavigate();
    const location = useLocation();
    return {
        push: (href: string) => navigate(href),
        replace: (href: string) => navigate(href, { replace: true }),
        back: () => navigate(-1),
        forward: () => navigate(1),
        refresh: () => {
            if (typeof window !== "undefined") window.location.reload();
        },
        prefetch: (_href: string) => {},
        pathname: location.pathname,
    };
}

export function useSearchParams(): URLSearchParams {
    const [params] = useRRSearchParams();
    return params;
}

export function useParams<T extends Record<string, string | undefined> = Record<string, string | undefined>>(): T {
    return useRRParams() as T;
}

export function redirect(href: string): never {
    if (typeof window !== "undefined") {
        window.location.href = href;
    }
    throw new Error(`redirect(${href})`);
}

export function notFound(): never {
    throw new Error("notFound()");
}
