'use client';

import { IconPlus } from '@tabler/icons-react';
import { PageWrapper } from '../components/PageWrapper';
import { notes } from '../store/notes';

export const NotesPage = () => (
  <PageWrapper
    eyebrow="Notes"
    title="Short notes from the work."
    subtitle="Things I learned while building products. Open a note to read it."
  >
    <div className="notes">
      {notes.map((note) => (
        <details key={note.id} className="note">
          <summary>
            <span className="mono">{note.date}</span>
            <div>
              <h3>{note.title}</h3>
              <p>{note.summary}</p>
            </div>
            <IconPlus className="plus" size={26} aria-hidden="true" />
          </summary>
          <div className="note-body">
            {note.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </details>
      ))}
    </div>
  </PageWrapper>
);
