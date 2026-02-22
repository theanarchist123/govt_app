import { CircularNav } from "@/components/layout/CircularNav";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-dvh pb-28">
            {children}
            <CircularNav />
        </div>
    );
}
