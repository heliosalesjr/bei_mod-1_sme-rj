import Hero from "@/components/Hero";
import { componentRegistry, navigationData } from "@/lib/registry";
import { notFound } from "next/navigation";

// Find title for component ID
const getComponentTitle = (id) => {
    for (const aula of navigationData) {
        const item = aula.items.find(i => i.id === id);
        if (item) return item.title;
    }
    return "Módulo de Ensino";
};

export default function ComponentPage({ params }) {
    // In Next.js 15, params is a Promise, but in 13/14 it's an object. 
    // Standard handling: treat as object first, but in recent versions needing await?
    // Let's assume standard object for now or await if it was async. 
    // But since this is a server component, we can use `params.id` directly usually,
    // or `use` in client. 
    // Let's try standard access. If it fails, we know why.
    // Actually, for robust code in latest Next.js (15+), params might be async.
    // The provided package.json says "next": "15.2.8". 
    // So params is a Promise.

    return <ComponentPageContent params={params} />;
}

async function ComponentPageContent({ params }) {
    // Next 15: await params
    const { id } = await params;

    const Component = componentRegistry[id];

    if (!Component) {
        notFound();
    }

    const title = getComponentTitle(id);

    return (
        <div className="flex min-h-screen flex-col bg-slate-50">
            <Hero
                title={title}
                subtitle={null}
                buttonText="Voltar à página principal"
                buttonHref="/"
            />

            <main className="container mx-auto px-4 py-12 md:px-6 md:py-16">
                <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12">
                    <div className="flex justify-center items-center w-full">
                        <Component />
                    </div>
                </div>
            </main>

            <footer className="w-full py-10 text-center text-blue-100 text-sm bg-blue-900 mt-12">
                <div className="container mx-auto px-4">
                    <p className="mb-2 font-semibold text-white">© 2026 BEĨ Educação</p>
                    <p className="text-xs text-blue-300 opacity-80">Desenvolvido em parceria com SME-Rio</p>
                </div>
            </footer>
        </div>
    );
}
