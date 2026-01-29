import Hero from "@/components/Hero";
import { navigationData } from "@/lib/registry";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Video, FileText, ImageIcon, List, CheckCircle2, Link as LinkIcon, HelpCircle } from "lucide-react";

// Helper to get icon for tag
// Helper to get icon for tag
const getTagIcon = (tag) => {
  switch (tag.toLowerCase()) {
    case '#video': return <Video className="w-3 h-3" />;
    case '#texto': return <FileText className="w-3 h-3" />;
    case '#imagens': return <ImageIcon className="w-3 h-3" />;
    case '#infografico': case '#visual': return <ImageIcon className="w-3 h-3" />;
    case '#lista': case '#passo-a-passo': return <List className="w-3 h-3" />;
    case '#exercicio': case '#atividade': case '#quiz': case '#pratica': return <CheckCircle2 className="w-3 h-3" />;
    case '#links': case '#artigo': case '#midia': case '#extra': return <LinkIcon className="w-3 h-3" />;
    case '#pdf': case '#download': return <FileText className="w-3 h-3" />; // Using FileText as proxy for PDF file type
    case '#interativo': case '#ferramenta': case '#digital': return <CheckCircle2 className="w-3 h-3" />; // Approximate
    default: return <HelpCircle className="w-3 h-3" />;
  }
}

// Color mapping for tags
const getTagColor = (tag) => {
  switch (tag.toLowerCase()) {
    case '#video': return "bg-red-100 text-red-700 hover:bg-red-200 border-red-200";
    case '#texto': case '#conteudo': return "bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200";
    case '#imagens': case '#visual': case '#infografico': return "bg-purple-100 text-purple-700 hover:bg-purple-200 border-purple-200";
    case '#atividade': case '#exercicio': case '#passo-a-passo': case '#quiz': case '#pratica': return "bg-green-100 text-green-700 hover:bg-green-200 border-green-200";
    case '#pdf': case '#download': case '#ferramenta': return "bg-orange-100 text-orange-700 hover:bg-orange-200 border-orange-200";
    case '#interativo': case '#digital': return "bg-cyan-100 text-cyan-700 hover:bg-cyan-200 border-cyan-200";
    case '#links': case '#artigo': case '#midia': case '#extra': return "bg-indigo-100 text-indigo-700 hover:bg-indigo-200 border-indigo-200";
    case '#comparativo': case '#contexto': case '#legislacao': return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200";
    default: return "bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200";
  }
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-sans">
      <Hero
        title="Formação Material de Educação Financeira"
        subtitle="Curso autoinstrucional para educadores da SME-Rio"
      />

      <main className="container mx-auto px-4 py-8 md:px-6 md:py-12 max-w-5xl space-y-16">

        {/* Introduction Section */}
        <div className="mb-4 border-b border-slate-200 pb-10">
          <h1 className="text-3xl md:text-4xl text-center font-extrabold text-slate-800 tracking-tight mb-6 leading-tight">
            Módulo 1: <span className="text-blue-700 block md:inline">Aprendendo a Lidar com Dinheiro</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-4xl text-justify">
            Este curso sobre a aplicação da Coleção <strong className="font-semibold text-slate-800">Aprendendo a Lidar com Dinheiro</strong> faz parte das ações de acompanhamento pedagógico promovidas pela <strong>BEĨ Educação</strong>, voltadas aos educadores e educadoras da Secretaria de Educação do Município do Rio de Janeiro que lecionam Matemática para turmas do 4º e 5º ano do Ensino Fundamental.
          </p>
        </div>

        {navigationData.map((aula, index) => (
          <div key={index} id={`aula-${index}`} className="relative space-y-6 scroll-mt-24">

            <div className="flex flex-col gap-2 border-b-2 border-slate-200 pb-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight">
                {aula.title}
              </h2>
              {aula.description && (
                <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                  {aula.description}
                </p>
              )}
            </div>

            {/* Cards List (Full Width) */}
            <div className="grid gap-3 grid-cols-1">
              {aula.items.map((item, itemIndex) => (
                <Link
                  key={item.id}
                  href={`/component/${item.id}`}
                  className="group"
                >
                  <Card className="transition-all duration-300 hover:shadow-lg hover:border-blue-300 border-slate-200 bg-white overflow-hidden group-hover:bg-blue-50/30">
                    <CardHeader className="p-5 flex flex-row items-center justify-between gap-4">

                      <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6 flex-1">
                        <CardTitle className="text-lg font-bold text-slate-700 group-hover:text-blue-700 transition-colors leading-tight">
                          <span className="text-blue-500 mr-2">{index + 1}.{itemIndex + 1}</span> {item.title}
                        </CardTitle>

                        <div className="flex flex-wrap gap-2">
                          {item.tags?.map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className={`flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] uppercase tracking-wider border opacity-70 group-hover:opacity-100 transition-opacity ${getTagColor(tag)}`}
                            >
                              {getTagIcon(tag)}
                              {tag.replace('#', '')}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <ExternalLink className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors shrink-0" />
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </main>

      <footer className="w-full py-10 text-center text-blue-100 text-sm bg-blue-900 mt-12">
        <div className="container mx-auto px-4">
          <p className="mb-2 font-semibold text-white">© 2026 BEĨ Educação</p>
          <p className="text-xs text-blue-300 opacity-80">Desenvolvido em parceria com SME-Rio</p>
        </div>
      </footer>
    </div>
  )
}
