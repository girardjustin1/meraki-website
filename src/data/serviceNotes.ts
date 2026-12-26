import { serviceNoteRecords } from './serviceNotes.generated';
import type { ServiceOption } from './services';

/**
 * Working notes on the menu: where each price came from and what still needs checking.
 * For the library only. A page that imports this puts the notes in its source.
 */
export interface OptionNotes {
  /** PDF menu price when it differs from the web menu. */
  pdfPrice?: number;
  note?: string;
}

export interface ServiceNotes {
  availabilityNote: string;
  source: string;
  /** By option name. Only options with a note are listed. */
  options: Record<string, OptionNotes>;
}

export const serviceNotes = (slug: string): ServiceNotes | undefined => serviceNoteRecords[slug];

/** A service's options with their working notes beside them. */
export const optionsWithNotes = (service: { slug: string; options: ServiceOption[] }): (ServiceOption & OptionNotes)[] =>
  service.options.map((o) => ({ ...o, ...serviceNotes(service.slug)?.options[o.name] }));
