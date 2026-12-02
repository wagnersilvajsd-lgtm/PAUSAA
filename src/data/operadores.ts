export interface Pausa {
  tipo: string;
  horario: string; // Horário de início no formato 24h "HH:MM" (ex: "10:15")
  horarioFim?: string; // Horário opcional de término no formato 24h "HH:MM"
}

export interface Operador {
  nome: string;
  pausas: Pausa[];
}

/**
 * ============================================================================
 * ESCALA FIXA DE OPERADORES E PAUSAS DIÁRIAS
 * ============================================================================
 * Para atualizar a escala da operação, basta editar, adicionar ou remover
 * objetos na lista abaixo seguindo o formato:
 *
 *   {
 *     nome: "NOME DO OPERADOR",
 *     pausas: [
 *       { tipo: "Pausa 1", horario: "09:00", horarioFim: "09:10" },
 *       { tipo: "Lanche",  horario: "10:45", horarioFim: "11:05" },
 *       { tipo: "Pausa 2", horario: "12:20", horarioFim: "12:30" },
 *     ],
 *   }
 *
 * O sinalizador disparará automaticamente 10 e 5 minutos antes de cada `horario`
 * (ou 25 e 10 minutos antes para os colaboradores configurados em `OPERADORES_AVISO_25_10`).
 * ============================================================================
 */
export const OPERADORES_AVISO_25_10: ReadonlySet<string> = new Set([
  "HYLLARY BIANKA NASCIMENTO FIRMINO",
  "SAMARA VITÓRIA RUFINO DOS SANTOS",
  "VICTOR SILVA DE SOUZA",
  "GABRIEL SANTOS DA CRUZ NÓBREGA",
  "JÚLIA MARIA SOUSA GOMES",
  "LAIS CAMILA CANUTO PATRICIO DE ABREU",
  "AMANDA SANT' ANNA",
  "ANA KAROLINE DA SILVA SANTOS",
  "LAUDENICE NASCIMENTO DA SILVA VIEIRA",
  "LIVIA MARIA GONÇALVES BERTI",
  "MARIA SARA CABRAL DA SILVEIRA",
  "ALANA KETLYN DA SILVA SANTOS",
  "GIAN GABRIEL MUNIZ TAVARES DOS SANTOS",
  "STEFANIE HERCULANO DA SILVA",
  "JANDERSON PAULINO DE SOUZA",
]);

export function getOperatorAlertStages(operatorName: string): [25, 10] | [10, 5] {
  return OPERADORES_AVISO_25_10.has(operatorName) ? [25, 10] : [10, 5];
}

export const OPERADORES_ESCALA: Operador[] = [
  {
    nome: "OPERADOR TESTE",
    pausas: [
      { tipo: "Pausa 1", horario: "09:00", horarioFim: "09:10" },
      { tipo: "Lanche", horario: "12:00", horarioFim: "12:20" },
      { tipo: "Pausa 2", horario: "15:00", horarioFim: "15:10" },
    ],
  },
  {
    nome: "PEDRO VINICIUS DA SILVA",
    pausas: [
      { tipo: "Pausa 1", horario: "01:30", horarioFim: "01:40" },
      { tipo: "Lanche", horario: "03:00", horarioFim: "03:20" },
      { tipo: "Pausa 2", horario: "04:50", horarioFim: "05:00" },
    ],
  },
  {
    nome: "LILIANE RODRIGUES DE OLIVEIRA",
    pausas: [
      { tipo: "Pausa 1", horario: "01:50", horarioFim: "02:00" },
      { tipo: "Lanche", horario: "03:30", horarioFim: "03:50" },
      { tipo: "Pausa 2", horario: "05:10", horarioFim: "05:20" },
    ],
  },
  {
    nome: "CRISTIANE SILVA DE MELO",
    pausas: [
      { tipo: "Pausa 1", horario: "07:10", horarioFim: "07:20" },
      { tipo: "Lanche", horario: "08:50", horarioFim: "09:10" },
      { tipo: "Pausa 2", horario: "10:50", horarioFim: "11:00" },
    ],
  },
  {
    nome: "DANIELLA DE SOUZA FELIX SILVESTRE",
    pausas: [
      { tipo: "Pausa 1", horario: "07:30", horarioFim: "07:40" },
      { tipo: "Lanche", horario: "09:20", horarioFim: "09:40" },
      { tipo: "Pausa 2", horario: "11:10", horarioFim: "11:20" },
    ],
  },
  {
    nome: "ANA KAROLINE DA SILVA SANTOS",
    pausas: [
      { tipo: "Pausa 1", horario: "07:20", horarioFim: "07:30" },
      { tipo: "Lanche", horario: "09:00", horarioFim: "09:20" },
      { tipo: "Pausa 2", horario: "11:00", horarioFim: "11:10" },
    ],
  },
  {
    nome: "AMANDA KELLY LACERDA",
    pausas: [
      { tipo: "Pausa 1", horario: "08:10", horarioFim: "08:20" },
      { tipo: "Lanche", horario: "10:00", horarioFim: "10:20" },
      { tipo: "Pausa 2", horario: "11:50", horarioFim: "12:00" },
    ],
  },
  {
    nome: "ANA KLECIA MARTINS DE ARAUJO",
    pausas: [
      { tipo: "Pausa 1", horario: "08:30", horarioFim: "08:40" },
      { tipo: "Lanche", horario: "10:30", horarioFim: "10:50" },
      { tipo: "Pausa 2", horario: "12:10", horarioFim: "12:20" },
    ],
  },
  {
    nome: "GABRIEL SANTOS DA CRUZ NÓBREGA",
    pausas: [
      { tipo: "Pausa 1", horario: "08:10", horarioFim: "08:20" },
      { tipo: "Lanche", horario: "10:10", horarioFim: "10:30" },
      { tipo: "Pausa 2", horario: "11:50", horarioFim: "12:00" },
    ],
  },
  {
    nome: "LAYDY DAYANE NASCIMENTO DA SILVA",
    pausas: [
      { tipo: "Pausa 1", horario: "08:20", horarioFim: "08:30" },
      { tipo: "Lanche", horario: "10:10", horarioFim: "10:30" },
      { tipo: "Pausa 2", horario: "12:00", horarioFim: "12:10" },
    ],
  },
  {
    nome: "IRLEY RAYANNE GOMES DO NASCIMENTO",
    pausas: [
      { tipo: "Pausa 1", horario: "08:30", horarioFim: "08:40" },
      { tipo: "Lanche", horario: "10:40", horarioFim: "11:00" },
      { tipo: "Pausa 2", horario: "12:10", horarioFim: "12:20" },
    ],
  },
  {
    nome: "AMANDA SANT' ANNA",
    pausas: [
      { tipo: "Pausa 1", horario: "08:50", horarioFim: "09:00" },
      { tipo: "Lanche", horario: "11:00", horarioFim: "11:20" },
      { tipo: "Pausa 2", horario: "12:30", horarioFim: "12:40" },
    ],
  },
  {
    nome: "MICHELI SANTANA DE FREITAS SILVA",
    pausas: [
      { tipo: "Pausa 1", horario: "08:40", horarioFim: "08:50" },
      { tipo: "Lanche", horario: "10:40", horarioFim: "11:00" },
      { tipo: "Pausa 2", horario: "12:20", horarioFim: "12:30" },
    ],
  },
  {
    nome: "ADELAIDE KAROLINE SOARES PEREIRA",
    pausas: [
      { tipo: "Pausa 1", horario: "09:00", horarioFim: "09:10" },
      { tipo: "Lanche", horario: "11:10", horarioFim: "11:30" },
      { tipo: "Pausa 2", horario: "12:40", horarioFim: "12:50" },
    ],
  },
  {
    nome: "BIANCA LETICIA FELIPE",
    pausas: [
      { tipo: "Pausa 1", horario: "09:10", horarioFim: "09:20" },
      { tipo: "Lanche", horario: "11:20", horarioFim: "11:40" },
      { tipo: "Pausa 2", horario: "12:40", horarioFim: "12:50" },
    ],
  },
  {
    nome: "KÁTIA CEANE GOMES DOS SANTOS",
    pausas: [
      { tipo: "Pausa 1", horario: "09:20", horarioFim: "09:30" },
      { tipo: "Lanche", horario: "11:30", horarioFim: "11:50" },
      { tipo: "Pausa 2", horario: "12:40", horarioFim: "12:50" },
    ],
  },
  {
    nome: "LAIS CAMILA CANUTO PATRICIO DE ABREU",
    pausas: [
      { tipo: "Pausa 1", horario: "09:40", horarioFim: "09:50" },
      { tipo: "Lanche", horario: "11:40", horarioFim: "12:00" },
      { tipo: "Pausa 2", horario: "13:20", horarioFim: "13:30" },
    ],
  },
  {
    nome: "MARIA SARA CABRAL DA SILVEIRA",
    pausas: [
      { tipo: "Pausa 1", horario: "09:50", horarioFim: "10:00" },
      { tipo: "Lanche", horario: "12:00", horarioFim: "12:20" },
      { tipo: "Pausa 2", horario: "13:40", horarioFim: "13:50" },
    ],
  },
  {
    nome: "MARIA CAROLINA GOMES FELIX",
    pausas: [
      { tipo: "Pausa 1", horario: "10:10", horarioFim: "10:20" },
      { tipo: "Lanche", horario: "12:00", horarioFim: "12:20" },
      { tipo: "Pausa 2", horario: "13:50", horarioFim: "14:00" },
    ],
  },
  {
    nome: "VANESSA RAQUEL SOARES DOS SANTOS",
    pausas: [
      { tipo: "Pausa 1", horario: "10:10", horarioFim: "10:20" },
      { tipo: "Lanche", horario: "12:20", horarioFim: "12:40" },
      { tipo: "Pausa 2", horario: "13:50", horarioFim: "14:00" },
    ],
  },
  {
    nome: "LAUDENICE NASCIMENTO DA SILVA VIEIRA",
    pausas: [
      { tipo: "Pausa 1", horario: "10:20", horarioFim: "10:30" },
      { tipo: "Lanche", horario: "12:40", horarioFim: "13:00" },
      { tipo: "Pausa 2", horario: "14:00", horarioFim: "14:10" },
    ],
  },
  {
    nome: "MARIA LETÍCIA DA SILVA ELIAS",
    pausas: [
      { tipo: "Pausa 1", horario: "10:30", horarioFim: "10:40" },
      { tipo: "Lanche", horario: "12:20", horarioFim: "12:40" },
      { tipo: "Pausa 2", horario: "14:00", horarioFim: "14:10" },
    ],
  },
  {
    nome: "STEFANIE HERCULANO DA SILVA",
    pausas: [
      { tipo: "Pausa 1", horario: "10:30", horarioFim: "10:40" },
      { tipo: "Lanche", horario: "13:00", horarioFim: "13:20" },
      { tipo: "Pausa 2", horario: "14:10", horarioFim: "14:20" },
    ],
  },
  {
    nome: "WILMARA FERREIRA DA SILVA",
    pausas: [
      { tipo: "Pausa 1", horario: "10:50", horarioFim: "11:00" },
      { tipo: "Lanche", horario: "12:40", horarioFim: "13:00" },
      { tipo: "Pausa 2", horario: "14:10", horarioFim: "14:20" },
    ],
  },
  {
    nome: "WISLANNY MARIA",
    pausas: [
      { tipo: "Pausa 1", horario: "11:00", horarioFim: "11:10" },
      { tipo: "Lanche", horario: "13:00", horarioFim: "13:20" },
      { tipo: "Pausa 2", horario: "14:10", horarioFim: "14:20" },
    ],
  },
  {
    nome: "GISELE LIANY CRUZ DA SILVA",
    pausas: [
      { tipo: "Pausa 1", horario: "10:50", horarioFim: "11:00" },
      { tipo: "Lanche", horario: "13:20", horarioFim: "13:40" },
      { tipo: "Pausa 2", horario: "14:15", horarioFim: "14:25" },
    ],
  },
  {
    nome: "BIANCA RODRIGUES NEVES",
    pausas: [
      { tipo: "Pausa 1", horario: "11:10", horarioFim: "11:20" },
      { tipo: "Lanche", horario: "13:40", horarioFim: "14:00" },
      { tipo: "Pausa 2", horario: "15:00", horarioFim: "15:10" },
    ],
  },
  {
    nome: "KAUANNE KARLA M R DA SILVA",
    pausas: [
      { tipo: "Pausa 1", horario: "11:20", horarioFim: "11:30" },
      { tipo: "Lanche", horario: "14:00", horarioFim: "14:20" },
      { tipo: "Pausa 2", horario: "15:10", horarioFim: "15:20" },
    ],
  },
  {
    nome: "RAFAELLY ALVES DA SILVA",
    pausas: [
      { tipo: "Pausa 1", horario: "11:20", horarioFim: "11:30" },
      { tipo: "Lanche", horario: "13:30", horarioFim: "13:50" },
      { tipo: "Pausa 2", horario: "15:00", horarioFim: "15:10" },
    ],
  },
  {
    nome: "MARIA VITORIA PEREIRA DOS SANTOS",
    pausas: [
      { tipo: "Pausa 1", horario: "11:40", horarioFim: "11:50" },
      { tipo: "Lanche", horario: "13:50", horarioFim: "14:10" },
      { tipo: "Pausa 2", horario: "15:10", horarioFim: "15:20" },
    ],
  },
  {
    nome: "RHAYSSA LÚCIA LIMA DE VASCONCELOS",
    pausas: [
      { tipo: "Pausa 1", horario: "11:30", horarioFim: "11:40" },
      { tipo: "Lanche", horario: "14:20", horarioFim: "14:40" },
      { tipo: "Pausa 2", horario: "15:10", horarioFim: "15:20" },
    ],
  },
  {
    nome: "VICTHORIA PAULA DA SILVA CABRAL",
    pausas: [
      { tipo: "Pausa 1", horario: "11:50", horarioFim: "12:00" },
      { tipo: "Lanche", horario: "14:10", horarioFim: "14:30" },
      { tipo: "Pausa 2", horario: "15:15", horarioFim: "15:25" },
    ],
  },
  {
    nome: "ALANA KETLYN DA SILVA SANTOS",
    pausas: [
      { tipo: "Pausa 1", horario: "11:50", horarioFim: "12:00" },
      { tipo: "Lanche", horario: "14:40", horarioFim: "15:00" },
      { tipo: "Pausa 2", horario: "15:15", horarioFim: "15:25" },
    ],
  },
  {
    nome: "THAIS SOARES REIS CARVALHO",
    pausas: [
      { tipo: "Pausa 1", horario: "11:30", horarioFim: "11:40" },
      { tipo: "Lanche", horario: "13:30", horarioFim: "13:50" },
      { tipo: "Pausa 2", horario: "15:05", horarioFim: "15:15" },
    ],
  },
  {
    nome: "JULIANA ALEXANDRE DA SILVA",
    pausas: [
      { tipo: "Pausa 1", horario: "12:30", horarioFim: "12:40" },
      { tipo: "Lanche", horario: "14:30", horarioFim: "14:50" },
      { tipo: "Pausa 2", horario: "16:05", horarioFim: "16:15" },
    ],
  },
  {
    nome: "RAFAELA PEREIRA DOS SANTOS",
    pausas: [
      { tipo: "Pausa 1", horario: "14:00", horarioFim: "14:10" },
      { tipo: "Lanche", horario: "15:30", horarioFim: "16:30" },
      { tipo: "Pausa 2", horario: "18:15", horarioFim: "18:25" },
    ],
  },
  {
    nome: "IZABELLA DAYANA DUARTE",
    pausas: [
      { tipo: "Pausa 1", horario: "14:30", horarioFim: "14:40" },
      { tipo: "Lanche", horario: "16:00", horarioFim: "16:20" },
      { tipo: "Pausa 2", horario: "17:35", horarioFim: "17:45" },
    ],
  },
  {
    nome: "SAMARA VITÓRIA RUFINO DOS SANTOS",
    pausas: [
      { tipo: "Pausa 1", horario: "15:00", horarioFim: "15:10" },
      { tipo: "Lanche", horario: "16:30", horarioFim: "16:50" },
      { tipo: "Pausa 2", horario: "18:05", horarioFim: "18:15" },
    ],
  },
  {
    nome: "TALLYTA SOUZA BATISTA",
    pausas: [
      { tipo: "Pausa 1", horario: "15:15", horarioFim: "15:25" },
      { tipo: "Lanche", horario: "16:50", horarioFim: "17:10" },
      { tipo: "Pausa 2", horario: "18:15", horarioFim: "18:25" },
    ],
  },
  {
    nome: "EVELLYN FERREIRA DE ALMEIDA",
    pausas: [
      { tipo: "Pausa 1", horario: "15:30", horarioFim: "15:40" },
      { tipo: "Lanche", horario: "17:10", horarioFim: "17:30" },
      { tipo: "Pausa 2", horario: "18:35", horarioFim: "18:45" },
    ],
  },
  {
    nome: "MARIANA TEODÓSIO MAIA MARIANO",
    pausas: [
      { tipo: "Pausa 1", horario: "15:00", horarioFim: "15:10" },
      { tipo: "Lanche", horario: "16:40", horarioFim: "17:00" },
      { tipo: "Pausa 2", horario: "18:20", horarioFim: "18:30" },
    ],
  },
  {
    nome: "ANA CLARA PEREIRA LOPES ANDRADE",
    pausas: [
      { tipo: "Pausa 1", horario: "15:45", horarioFim: "15:55" },
      { tipo: "Lanche", horario: "17:30", horarioFim: "17:50" },
      { tipo: "Pausa 2", horario: "18:45", horarioFim: "18:55" },
    ],
  },
  {
    nome: "LIVIA MARIA GONÇALVES BERTI",
    pausas: [
      { tipo: "Pausa 1", horario: "16:00", horarioFim: "16:10" },
      { tipo: "Lanche", horario: "17:50", horarioFim: "18:10" },
      { tipo: "Pausa 2", horario: "18:45", horarioFim: "18:55" },
    ],
  },
  {
    nome: "DAIANA LIMA",
    pausas: [
      { tipo: "Pausa 1", horario: "15:30", horarioFim: "15:40" },
      { tipo: "Lanche", horario: "17:10", horarioFim: "17:30" },
      { tipo: "Pausa 2", horario: "18:50", horarioFim: "19:00" },
    ],
  },
  {
    nome: "ANA VITÓRIA DA SILVA CARVALHO",
    pausas: [
      { tipo: "Pausa 1", horario: "17:20", horarioFim: "17:30" },
      { tipo: "Lanche", horario: "19:00", horarioFim: "19:20" },
      { tipo: "Pausa 2", horario: "20:50", horarioFim: "21:00" },
    ],
  },
  {
    nome: "VICTOR SILVA DE SOUZA",
    pausas: [
      { tipo: "Pausa 1", horario: "17:40", horarioFim: "17:50" },
      { tipo: "Lanche", horario: "19:20", horarioFim: "19:40" },
      { tipo: "Pausa 2", horario: "21:05", horarioFim: "21:15" },
    ],
  },
  {
    nome: "LUCIMAR SILVA DO REGO ARAUJO",
    pausas: [
      { tipo: "Pausa 1", horario: "17:30", horarioFim: "17:40" },
      { tipo: "Lanche", horario: "19:10", horarioFim: "19:30" },
      { tipo: "Pausa 2", horario: "20:55", horarioFim: "21:05" },
    ],
  },
  {
    nome: "LUIZ FELIPE SOUZA COSTA",
    pausas: [
      { tipo: "Pausa 1", horario: "18:20", horarioFim: "18:30" },
      { tipo: "Lanche", horario: "20:00", horarioFim: "20:20" },
      { tipo: "Pausa 2", horario: "21:50", horarioFim: "22:00" },
    ],
  },
  {
    nome: "VITORIA LIMA DA SILVA",
    pausas: [
      { tipo: "Pausa 1", horario: "18:30", horarioFim: "18:40" },
      { tipo: "Lanche", horario: "20:10", horarioFim: "20:30" },
      { tipo: "Pausa 2", horario: "21:55", horarioFim: "22:05" },
    ],
  },
  {
    nome: "JÉSSICA MARIA DE SOUZA FELIX",
    pausas: [
      { tipo: "Pausa 1", horario: "19:40", horarioFim: "19:50" },
      { tipo: "Lanche", horario: "21:10", horarioFim: "21:30" },
      { tipo: "Pausa 2", horario: "22:50", horarioFim: "23:00" },
    ],
  },
  {
    nome: "ALESSANDRA MORAIS DE LIMA",
    pausas: [
      { tipo: "Pausa 1", horario: "19:50", horarioFim: "20:00" },
      { tipo: "Lanche", horario: "21:30", horarioFim: "21:50" },
      { tipo: "Pausa 2", horario: "23:00", horarioFim: "23:10" },
    ],
  },
  {
    nome: "LUANA SILVA DO NASCIMENTO",
    pausas: [
      { tipo: "Pausa 1", horario: "01:10", horarioFim: "01:20" },
      { tipo: "Lanche", horario: "02:55", horarioFim: "03:15" },
      { tipo: "Pausa 2", horario: "04:30", horarioFim: "04:40" },
    ],
  },
  {
    nome: "LIANDRA LAYSA DOMINGUES OLIVEIRA",
    pausas: [
      { tipo: "Pausa 1", horario: "09:25", horarioFim: "09:35" },
      { tipo: "Lanche", horario: "11:10", horarioFim: "11:30" },
      { tipo: "Pausa 2", horario: "12:45", horarioFim: "12:55" },
    ],
  },
  {
    nome: "JÚLIA MARIA SOUSA GOMES",
    pausas: [
      { tipo: "Pausa 1", horario: "10:05", horarioFim: "10:15" },
      { tipo: "Lanche", horario: "11:50", horarioFim: "12:10" },
      { tipo: "Pausa 2", horario: "13:25", horarioFim: "13:35" },
    ],
  },
  {
    nome: "MARIA EDUARDA DE LIMA",
    pausas: [
      { tipo: "Pausa 1", horario: "10:20", horarioFim: "10:30" },
      { tipo: "Lanche", horario: "12:05", horarioFim: "12:25" },
      { tipo: "Pausa 2", horario: "13:40", horarioFim: "13:50" },
    ],
  },
  {
    nome: "HYLLARY BIANKA NASCIMENTO FIRMINO",
    pausas: [
      { tipo: "Pausa 1", horario: "14:10", horarioFim: "14:20" },
      { tipo: "Lanche", horario: "15:55", horarioFim: "16:15" },
      { tipo: "Pausa 2", horario: "17:30", horarioFim: "17:40" },
    ],
  },
  {
    nome: "ISAC PEREIRA TONON",
    pausas: [
      { tipo: "Pausa 1", horario: "15:10", horarioFim: "15:20" },
      { tipo: "Lanche", horario: "16:55", horarioFim: "17:15" },
      { tipo: "Pausa 2", horario: "18:30", horarioFim: "18:40" },
    ],
  },
  {
    nome: "PEDRO HENRIQUE SANTOS",
    pausas: [
      { tipo: "Pausa 1", horario: "15:40", horarioFim: "15:50" },
      { tipo: "Lanche", horario: "17:25", horarioFim: "17:45" },
      { tipo: "Pausa 2", horario: "19:00", horarioFim: "19:10" },
    ],
  },
  {
    nome: "GIAN GABRIEL MUNIZ TAVARES DOS SANTOS",
    pausas: [
      { tipo: "Pausa 1", horario: "16:10", horarioFim: "16:20" },
      { tipo: "Lanche", horario: "17:55", horarioFim: "18:15" },
      { tipo: "Pausa 2", horario: "19:30", horarioFim: "19:40" },
    ],
  },
  {
    nome: "ERIKA KELLA QUEIROZ BALBINO",
    pausas: [
      { tipo: "Pausa 1", horario: "19:00", horarioFim: "19:10" },
      { tipo: "Lanche", horario: "20:45", horarioFim: "21:05" },
      { tipo: "Pausa 2", horario: "22:20", horarioFim: "22:30" },
    ],
  },
  {
    nome: "JANDERSON PAULINO DE SOUZA",
    pausas: [
      { tipo: "Pausa 1", horario: "19:10", horarioFim: "19:20" },
      { tipo: "Lanche", horario: "20:55", horarioFim: "21:15" },
      { tipo: "Pausa 2", horario: "22:30", horarioFim: "22:40" },
    ],
  },
];
