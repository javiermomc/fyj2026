export type Ticket = {
  name: string;
  surnames: string;
  label: string;
  guests: string;
  isConfirmed: boolean;
  confirmation: number;
  civil: boolean;
  origin: string;
};

export const confirmationUrl = 'https://script.google.com/macros/s/AKfycbyVYBCmZL-kKm1nRoL6tTO_ax-gzJzjpx7_SNOFrzWyU7jpD3_kPGtuDtkPvJYexc3t0w/exec';

const csvUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSpmUBJwEM4gD_2ov7K3WXUjSMyd__tI7ObNeJkceiJnfw9R__avcaKAgkJRMb_U2BB0JCmeypfltmH/pub?gid=899378204&single=true&output=csv';

export function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLocaleLowerCase();
}

function parseCsv(csv: string): Ticket[] {
  const rows = csv.match(/(?:^|\n)(?:"(?:[^"]|"")*"|[^,\n]*)?(?:,(?:"(?:[^"]|"")*"|[^,\n]*))*?(?=\n|$)/g) ?? [];
  const values = rows.map((row) => row.replace(/^\n/, '').split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map((value) =>
    value.trim().replace(/^"|"$/g, '').replace(/""/g, ''))
  );
  const headers = values.shift()?.map(normalize) ?? [];
  const indexOf = (header: string) => headers.indexOf(normalize(header));
  const nameIndex = indexOf('Nombre');
  const surnamesIndex = indexOf('Apellido(s)');
  const labelIndex = indexOf('Etiqueta');
  const guestsIndex = indexOf('Invitados');
  const confirmationIndex = indexOf('Confirmación');
  const civilIndex = indexOf('Civil');
  const originIndex = indexOf('Origen');

  return values
    .filter((row) => row.some((value) => value.length > 0))
    .map((row) => ({
      name: row[nameIndex] ?? '',
      surnames: row[surnamesIndex] ?? '',
      label: row[labelIndex] ?? '',
      guests: row[guestsIndex] ?? '',
      isConfirmed: row[confirmationIndex] != '',
      confirmation: Number(row[confirmationIndex] ?? '0'),
      civil: (row[civilIndex] ?? 'FALSE') == 'TRUE',
      origin: row[originIndex] ?? '',
    }));
}

let ticketsPromise: Promise<Ticket[]> | undefined;
ticketsPromise ??= fetch(csvUrl).then(async (response) => {
  if (!response.ok) throw new Error(`Unable to load ${csvUrl}`);
  return parseCsv(await response.text());
});

let tickets: undefined | Ticket[] = undefined;
ticketsPromise.then(items => tickets = items).catch(err => { console.error(err); tickets = [] });
export async function getTickets(): Promise<Ticket[]> {
  if (!tickets)
    await ticketsPromise;
  return tickets!;
}

export async function getTicketFromUrl() {
  const parameters = new URLSearchParams(window.location.search);

  const tickets = await getTickets();
  return tickets.find(
    (item) =>
      Array.from(parameters.keys()).some((parameter) => normalize(parameter) === normalize(item.label))
  );
}

export function getHostFromTicket(ticket: Ticket): 'Fer' | 'Javi' {
  return normalize(ticket.origin) === 'javi' ? 'Javi' : 'Fer';
}