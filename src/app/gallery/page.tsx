import { Gallery } from "@/components/gallery";
import { Header } from "@/components/header";

export default function GalleryPage() {
    return (
        <main className="bg-black min-h-screen selection:bg-primary selection:text-black pt-20">
            <Header />
            <Gallery />
        </main>
    );
}
