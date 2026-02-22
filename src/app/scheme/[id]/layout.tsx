import { schemes } from "@/data/schemes";

export function generateStaticParams() {
    return schemes.map((scheme) => ({
        id: scheme.id,
    }));
}

export default function SchemeDetailLayout({ children }: { children: React.ReactNode }) {
    return children;
}
