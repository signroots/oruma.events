import Link from "@/components/common/Link";

export default function NotFound() {
    return (
        <div style={{ padding: "120px 20px", textAlign: "center" }}>
            <h1>404</h1>
            <p>Page not found.</p>
            <Link href="/">Go home</Link>
        </div>
    );
}
