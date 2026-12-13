import { ArrowUpRight } from 'lucide-react';
import { EMAIL, LOCATION, STACK } from '@/lib/projects';
import { FIRST } from '@/lib/palette';
import type { Project } from '@/lib/types';
import { Shot } from './Shot';
import { IDS, type Field, type Palette } from './usePalette';

export function ProjectView({ project }: { project: Project }) {
  const { title, image, plate, figure } = project;
  const where = image ? `Visit ${project.linkLabel}` : `${title} on the ${project.linkLabel}`;

  return (
    <article className="view" aria-labelledby={IDS.title}>
      {image ? (
        <div className="well">
          <Shot
            src={image}
            alt={`Screenshot of the ${title} home page`}
            preload={project.slug === FIRST}
          />
        </div>
      ) : (
        plate && (
          <div className="well plate">
            <dl className="plate-rows">
              {plate.rows.map(({ label, value }) => (
                <div key={label} className="plate-row">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="plate-note">{plate.note}</p>
          </div>
        )
      )}

      <div className="project-head">
        <div className="title-block">
          <h2 id={IDS.title} className="view-title" tabIndex={-1}>
            {title}
          </h2>
          <p className="context">{project.context}</p>
        </div>
        {figure && (
          <p className="figure">
            <span className="figure-value">{figure.value}</span>
            <span className="figure-label">{figure.label}</span>
          </p>
        )}
      </div>

      <p className="summary">{project.summary}</p>

      <ul role="list" className="chips">
        {project.technologies.map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>

      <a
        id={IDS.open}
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="button-outline project-link"
        aria-label={`${where}, opens in a new tab`}
      >
        {project.linkLabel}
        <ArrowUpRight size={12} strokeWidth={2.4} aria-hidden="true" />
      </a>
    </article>
  );
}

export function StackView() {
  return (
    <article className="view view-stacked stack" aria-labelledby={IDS.title}>
      <div className="view-head">
        <h2 id={IDS.title} className="view-title" tabIndex={-1}>
          One person across the stack.
        </h2>
        <p className="view-sub">Interfaces, content models, and the APIs underneath.</p>
      </div>
      <dl className="stack-rows">
        {STACK.map(([group, names]) => (
          <div key={group} className="stack-row">
            <dt>{group}</dt>
            <dd>{names.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

const COPY: Record<Field, { label: string; error: string }> = {
  name: { label: 'Name', error: 'Enter your name.' },
  email: { label: 'Email', error: 'Enter an email address I can reply to.' },
  message: { label: 'Message', error: 'Write a short message.' },
};

function FormField({ field, palette }: { field: Field; palette: Palette }) {
  const { values, errors, setValue } = palette;
  const id = IDS[field];
  const invalid = !!errors[field];
  const control = {
    id,
    name: field,
    className: 'field',
    'aria-required': true,
    'aria-invalid': invalid,
    'aria-describedby': invalid ? `${id}-error` : undefined,
    value: values[field],
  };

  return (
    <div className="field-group">
      <label htmlFor={id} className="field-label">
        {COPY[field].label}
      </label>
      {field === 'message' ? (
        <textarea {...control} rows={4} onChange={(e) => setValue(field, e.target.value)} />
      ) : (
        <input
          {...control}
          type={field === 'email' ? 'email' : 'text'}
          autoComplete={field}
          onChange={(e) => setValue(field, e.target.value)}
        />
      )}
      {invalid && (
        <p id={`${id}-error`} className="field-error">
          {COPY[field].error}
        </p>
      )}
    </div>
  );
}

export function ContactView({ palette }: { palette: Palette }) {
  const { status, submit, again } = palette;

  return (
    <article className="view view-stacked" aria-labelledby={IDS.title}>
      <div className="view-head">
        <h2 id={IDS.title} className="view-title" tabIndex={-1}>
          Open to new projects.
        </h2>
        <p className="view-sub">Tell me what you are building.</p>
      </div>

      <dl className="facts">
        <div className="fact">
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${EMAIL}`} className="text-link email-link">
              {EMAIL}
            </a>
          </dd>
        </div>
        <div className="fact">
          <dt>Based in</dt>
          <dd>{LOCATION}</dd>
        </div>
      </dl>

      {status === 'sent' ? (
        <div className="sent">
          <p id={IDS.sent} className="sent-title" tabIndex={-1}>
            Message sent.
          </p>
          <p className="sent-note">I’ll get back to you shortly.</p>
          <button type="button" className="button-outline" onClick={again}>
            Send another
          </button>
        </div>
      ) : (
        <form noValidate onSubmit={submit} className="form">
          <div className="form-pair">
            <FormField field="name" palette={palette} />
            <FormField field="email" palette={palette} />
          </div>
          <FormField field="message" palette={palette} />
          {status === 'error' && (
            <p role="alert" className="form-alert">
              That didn’t send. Try again, or email {EMAIL} directly.
            </p>
          )}
          {/* aria-disabled, not disabled: a disabled button drops focus to the
              page, and a failed send should leave it where it was. */}
          <button
            type="submit"
            className="button-solid"
            aria-disabled={status === 'sending' || undefined}
          >
            {status === 'sending' ? 'Sending' : 'Send message'}
          </button>
        </form>
      )}
    </article>
  );
}
