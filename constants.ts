
import type { Subject } from './types';

export const STUDY_PLAN: Subject[] = [
  {
    "id": "portugues",
    "name": "LÍNGUA PORTUGUESA",
    "program": "até a 4ª série do Ensino Fundamental",
    "categories": [
      {
        "id": "gramatica",
        "name": "Gramática",
        "topics": [
          "Frases", "Pontuação", "Sinais de Pontuação", "Relação entre palavras", "Fonemas e letras", "Substantivo", "Adjetivo",
          "Separação de sílabas", "Artigo", "Numeral", "Encontros vocálicos", "Encontros consonantais e dígrafo", "Verbos",
          "Tonicidade das palavras", "Sílaba tônica", "Sujeito e predicado", "Verbos intransitivos e transitivos",
          "Verbos transitivos diretos e indiretos", "Uso da crase", "Pronomes", "Formas nominais", "Locuções verbais",
          "Adjuntos adnominais e adverbiais", "Termos da oração", "Classes de palavras", "Concordância nominal",
          "Regência verbal", "Vozes verbais", "Regência nominal"
        ]
      },
      {
        "id": "linguagem",
        "name": "Linguagem",
        "topics": [
          "Comparações", "Criação de palavras", "Uso do travessão", "Discurso direto e indireto", "Relações entre nome e personagem",
          "História em quadrinhos", "Relação entre ideias", "Intensificações", "Personificação", "Oposição", "Provérbios",
          "Onomatopeias", "Repetições", "Expressões ao pé da letra", "Palavras e ilustrações", "Metáfora", "Associação de ideias"
        ]
      },
      {
        "id": "habilidades",
        "name": "Habilidades",
        "topics": [
          "INTERPRETAÇÃO DE TEXTO"
        ]
      }
    ]
  },
  {
    "id": "matematica",
    "name": "MATEMÁTICA E RACIOCÍNIO LÓGICO",
    "program": "até a 4ª série do Ensino Fundamental",
    "categories": [
      {
        "id": "matematica",
        "name": "Matemática",
        "topics": [
          "Conjuntos", "Números naturais", "Sistemas de numeração", "Operações no conjunto dos números naturais",
          "Múltiplos e divisores em N", "Radiciação", "Máximo divisor comum", "Mínimo múltiplo comum",
          "Conjunto de números fracionários", "Operações fundamentais com números fracionários", "Problemas com números fracionários",
          "Números decimais", "Introdução à geometria", "Medidas de comprimento, superfície, volume, capacidade e massa",
          "Conjunto de números inteiros relativos", "Operações no conjunto dos inteiros", "Conjunto dos números racionais",
          "Operações fundamentais com números racionais", "Problemas usando as quatro operações"
        ]
      },
      {
        "id": "raciocinio_logico",
        "name": "Raciocínio Lógico",
        "topics": [
          "Problemas de raciocínio lógico", "Avaliação de sequência lógica e coordenação viso-motora", "Orientação espacial e temporal",
          "Formação de conceitos", "Discriminação de elementos", "Reversibilidade", "Sequência lógica de números, letras, palavras e figuras",
          "Problemas lógicos com dados, figuras e palitos",
          "Compreensão do processo lógico que, a partir de um conjunto de hipóteses, conduz, de forma válida, a conclusões determinadas",
          "Estrutura lógica de relações arbitrárias entre pessoas, lugares, objetos ou eventos fictícios",
          "Deduzir novas informações das relações fornecidas e avaliar as condições usadas para estabelecer a estrutura daquelas relações",
          "Compreensão e elaboração da lógica das situações por meio de: raciocínio verbal, raciocínio matemático, raciocínio quantitativo e raciocínio sequencial"
        ]
      }
    ]
  },
  {
    "id": "informatica",
    "name": "NOÇÕES DE INFORMÁTICA",
    "program": "Conhecimentos gerais",
    "categories": [
      {
        "id": "geral",
        "name": "Conteúdo",
        "topics": [
          "Conhecimentos básicos de arquivos e pastas, utilização, ferramentas, periféricos, instalação e configurações gerais",
          "Conhecimentos em Edição de textos, planilhas e apresentações (pacote Microsoft Office)",
          "Noções básicas de sistema operacionais (ambiente Windows)",
          "Conhecimentos básicos de Internet (configurações básicas, navegadores, sites de buscas e pesquisas, serviços on-line, e-mails e segurança)",
          "Noções de Segurança da informação, procedimentos de segurança, vírus, worms e spam",
          "Aplicativos para segurança (antivírus, firewall, antispyware etc.)",
          "Procedimentos de backup"
        ]
      }
    ]
  }
];
