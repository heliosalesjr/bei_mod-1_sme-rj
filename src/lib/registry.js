import PageApresentacao1 from '@/components/content/PageApresentacao1';
import PageApresentacao2 from '@/components/content/PageApresentacao2';
import PageApresentacao4 from '@/components/content/PageApresentacao4';
import PageApresentacaoObj from '@/components/content/PageApresentacaoObj';
import Modulo1Intro from '@/components/content/Modulo1Intro';
import Modulo1Objetivos from '@/components/content/Modulo1Objetivos';
import Modulo1Situacao from '@/components/content/Modulo1Situacao';
import Modulo1Midia from '@/components/content/Modulo1Midia';
import Modulo1Video from '@/components/content/Modulo1Video';
import EFIntro from '@/components/content/EFIntro';
import EF2 from '@/components/content/EF2';
import EF3 from '@/components/content/EF3';
import EF4 from '@/components/content/EF4';
import EF5 from '@/components/content/EF5';
import Met1 from '@/components/content/Met1';
import Met2 from '@/components/content/Met2';
import Met3 from '@/components/content/Met3';
import Met4 from '@/components/content/Met4';
import Met5 from '@/components/content/Met5';
import Met6 from '@/components/content/Met6';
import Mat1 from '@/components/content/Mat1';
import Mat2 from '@/components/content/Mat2';
import Mat3 from '@/components/content/Mat3';
import Mat4 from '@/components/content/Mat4';
import Mat5 from '@/components/content/Mat5';
import Mat6 from '@/components/content/Mat6';
import Mat7 from '@/components/content/Mat7';
import Mat8 from '@/components/content/Mat8';
import Mat9 from '@/components/content/Mat9';

export const componentRegistry = {
  'apresentacao-1': PageApresentacao1,
  'apresentacao-2': PageApresentacao2,
  'estrutura': PageApresentacao4,
  'objetivos-formacao': PageApresentacaoObj,
  'modulo-1-intro': Modulo1Intro,
  'modulo-1-objetivos': Modulo1Objetivos,
  'modulo-1-situacao': Modulo1Situacao,
  'modulo-1-midia': Modulo1Midia,
  'modulo-1-video': Modulo1Video,
  'ef-intro': EFIntro,
  'ef-2': EF2,
  'ef-3': EF3,
  'ef-4': EF4,
  'ef-5': EF5,
  'met-1': Met1,
  'met-2': Met2,
  'met-3': Met3,
  'met-4': Met4,
  'met-5': Met5,
  'met-6': Met6,
  'mat-1': Mat1,
  'mat-2': Mat2,
  'mat-3': Mat3,
  'mat-444': Mat4,
  'mat-5': Mat5,
  'mat-6': Mat6,
  'mat-7': Mat7,
  'mat-8': Mat8, // Encerramento do Módulo 1
  'what': Mat9  // O que aprendi?
};

export const navigationData = [
  {
    title: 'Aula 1: Apresentação',
    description: 'Conheça a estrutura do curso, seus objetivos e a importância da educação financeira.',
    items: [
      { id: 'apresentacao-1', title: 'Apresentação do Curso', tags: ['#texto', '#video'] },
      { id: 'apresentacao-2', title: 'Autonomia', tags: ['#texto', '#conceito'] },
      { id: 'estrutura', title: 'Estrutura do Curso', tags: ['#infografico', '#visual'] },
      { id: 'objetivos-formacao', title: 'Objetivos da Formação', tags: ['#lista', '#texto'] },
    ]
  },
  {
    title: 'Aula 2: Módulo 1',
    description: 'Introdução ao primeiro módulo, abordando a situação financeira dos brasileiros.',
    items: [
      { id: 'modulo-1-intro', title: 'O Módulo 1', tags: ['#texto'] },
      { id: 'modulo-1-objetivos', title: 'Objetivos do Módulo', tags: ['#lista'] },
      { id: 'modulo-1-situacao', title: 'Situação e Importância', tags: ['#texto', '#contexto'] },
      { id: 'modulo-1-midia', title: 'Educação Financeira na Mídia', tags: ['#midia', '#imagens'] },
      { id: 'modulo-1-video', title: 'A situação financeira dos Brasileiros', tags: ['#video', '#links', '#artigo'] },
    ]
  },
  {
    title: 'Aula 3: Educação Financeira',
    description: 'Conceitos fundamentais e a diferença entre matemática financeira e educação financeira.',
    items: [
      { id: 'ef-intro', title: 'Introdução', tags: ['#texto'] },
      { id: 'ef-2', title: 'Educação Financeira no Ensino Fundamental', tags: ['#texto', '#legislacao'] },
      { id: 'ef-3', title: 'Matemática Financeira vs Educação Financeira', tags: ['#comparativo', '#interativo'] },
      { id: 'ef-4', title: 'O programa da BEĨ Educação', tags: ['#texto'] },
      { id: 'ef-5', title: 'Mais sobre o programa', tags: ['#texto'] },
    ]
  },
  {
    title: 'Aula 4: Metodologias',
    description: 'Metodologias ativas e aprendizagem baseada em projetos.',
    items: [
      { id: 'met-1', title: 'Metodologias Ativas', tags: ['#texto', '#conceito'] },
      { id: 'met-2', title: 'Aprendizagem Baseada em Projetos', tags: ['#texto', '#pratica'] },
      { id: 'met-3', title: 'ABP - Resumo', tags: ['#resumo', '#infografico'] },
      { id: 'met-4', title: 'Pequenos Projetos Didáticos Ativos', tags: ['#texto'] },
      { id: 'met-5', title: 'Fator de Mobilização', tags: ['#texto'] },
      { id: 'met-6', title: 'Mais sobre mobilização', tags: ['#texto'] },
    ]
  },
  {
    title: 'Aula 5: Material Didático',
    description: 'Exploração dos materiais: Livro do Estudante, Caderno do Educador e outros recursos.',
    items: [
      { id: 'mat-1', title: 'Estrutura do Livro do Estudante', tags: ['#texto', '#pdf', '#visual'] },
      { id: 'mat-2', title: 'Estrutura do Caderno do Educador', tags: ['#texto', '#pdf', '#visual'] },
      { id: 'mat-3', title: 'Como iniciar a aplicação do programa', tags: ['#passo-a-passo', '#interativo'] },
      { id: 'mat-444', title: 'Diagnóstico do perfil da turma', tags: ['#ferramenta', '#download'] },
      { id: 'mat-5', title: 'Diário de Bordo', tags: ['#atividade', '#pratica'] },
      { id: 'mat-6', title: 'Padlet', tags: ['#ferramenta', '#digital'] },
      { id: 'mat-7', title: 'Saiba Mais - Links', tags: ['#links', '#extra'] },
    ]
  },
  {
    title: 'Aula 6: Encerramento',
    description: 'Conclusão do módulo e reflexão sobre o aprendizado.',
    items: [
      { id: 'mat-8', title: 'Encerramento do Módulo 1', tags: ['#texto', '#conclusao'] },
      { id: 'what', title: 'O que aprendi?', tags: ['#reflexao', '#quiz'] },
    ]
  }
];
