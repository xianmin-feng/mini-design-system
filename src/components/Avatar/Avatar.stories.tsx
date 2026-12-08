import type { CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Avatar } from './Avatar';
// Local test images (generic person silhouettes), so the photo stories need no network.
import portrait1 from './test-assets/portrait-1.svg';
import portrait2 from './test-assets/portrait-2.svg';

const sizes = ['sm', 'md', 'lg', 'xl'] as const;
const statuses = ['active', 'away', 'busy', 'inactive'] as const;

/** Demo scaffolding only. */
const s = {
  row: { display: 'flex', alignItems: 'center', gap: 'var(--space-4)' },
  column: { display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' },
  item: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'var(--space-2)',
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-xs)',
    lineHeight: 'var(--leading-normal)',
    color: 'var(--color-text-muted)',
  },
  stack: { display: 'flex', paddingLeft: 'var(--space-2)' },
  // Each avatar slides over the one before it.
  stacked: { marginLeft: 'calc(var(--space-2) * -1)' },
  person: {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--space-2)',
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--leading-normal)',
    color: 'var(--color-text)',
  },
  // Overview page
  page: {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-8)',
    minHeight: '100vh',
    boxSizing: 'border-box',
    padding: 'var(--space-8)',
    backgroundColor: 'var(--color-bg-subtle)',
    fontFamily: 'var(--font-sans)',
  },
  intro: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'var(--space-2)',
    textAlign: 'center',
  },
  title: {
    margin: 0,
    fontSize: 'var(--text-xl)',
    fontWeight: 'var(--weight-semibold)',
    lineHeight: 'var(--leading-tight)',
    color: 'var(--color-text)',
  },
  lead: {
    margin: 0,
    fontSize: 'var(--text-md)',
    lineHeight: 'var(--leading-normal)',
    color: 'var(--color-text-muted)',
  },
  section: { display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' },
  heading: {
    margin: 0,
    fontFamily: 'var(--font-sans)',
    fontSize: 'var(--text-xs)',
    fontWeight: 'var(--weight-semibold)',
    lineHeight: 'var(--leading-normal)',
    color: 'var(--color-text-muted)',
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  stage: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 'var(--space-8)',
    borderRadius: 'var(--radius-lg)',
    backgroundColor: 'var(--color-bg)',
    boxShadow: 'var(--shadow-sm)',
  },
  rowCentered: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--space-4)',
  },
  rowEndCentered: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 'var(--space-4)',
  },
} satisfies Record<string, CSSProperties>;

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  args: {
    name: 'Mia Feng',
  },
  argTypes: {
    size: { control: 'inline-radio', options: sizes },
    status: { control: 'inline-radio', options: [undefined, ...statuses] },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Everything on one page. The avatar at the top follows the Controls panel
 * (size, status, src, ring); the sections below are fixed.
 */
export const Overview: Story = {
  parameters: { layout: 'fullscreen' },
  args: { src: portrait1, size: 'xl', status: 'active' },
  render: (args) => (
    <div style={s.page}>
      <div style={s.intro}>
        <h1 style={s.title}>Avatar</h1>
        <p style={s.lead}>
          A person's photo with an optional status indicator. Four sizes, four statuses, and
          initials when there is no photo.
        </p>
      </div>

      <div style={s.stage}>
        <Avatar {...args} />
      </div>

      <div style={s.section}>
        <p style={s.heading}>All sizes</p>
        <div style={s.rowEndCentered}>
          {sizes.map((size) => (
            <div key={size} style={s.item}>
              <Avatar name="Mia Feng" src={portrait1} size={size} status="active" />
              <span>{size}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={s.section}>
        <p style={s.heading}>All statuses</p>
        <div style={s.rowCentered}>
          {statuses.map((status) => (
            <div key={status} style={s.item}>
              <Avatar name="Ana Souza" src={portrait2} size="xl" status={status} />
              <span>{status}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={s.section}>
        <p style={s.heading}>Initials fallback</p>
        <div style={s.rowEndCentered}>
          <Avatar name="Mia Feng" size="sm" status="active" />
          <Avatar name="Ana Souza" size="md" status="away" />
          <Avatar name="Kenji Watanabe" size="lg" status="busy" />
          <Avatar name="Priya Raman" size="xl" status="inactive" />
        </div>
      </div>
    </div>
  ),
};

export const Photo: Story = {
  args: { src: portrait1, size: 'lg' },
};

export const Initials: Story = {
  args: { size: 'lg' },
};

/** The URL can't load, so `onError` swaps in the initials. */
export const BrokenImage: Story = {
  name: 'Broken image (falls back to initials)',
  args: { src: 'data:image/png;base64,broken', size: 'lg' },
};

export const AllSizes: Story = {
  render: (args) => (
    <div style={s.column}>
      {[portrait1, undefined].map((src) => (
        <div key={src ?? 'initials'} style={s.row}>
          {sizes.map((size) => (
            <Avatar key={size} {...args} src={src} size={size} status="active" />
          ))}
        </div>
      ))}
    </div>
  ),
};

export const AllStatuses: Story = {
  render: (args) => (
    <div style={s.column}>
      {sizes.map((size) => (
        <div key={size} style={s.row}>
          {statuses.map((status) => (
            <div key={status} style={s.item}>
              <Avatar {...args} src={portrait2} name="Ana Souza" size={size} status={status} />
              {/* Caption only under the last row, to keep the grid readable. */}
              {size === 'xl' ? <span>{status}</span> : null}
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const WithRing: Story = {
  name: 'With ring (overlapping stack of 4)',
  render: (args) => (
    <div style={s.stack}>
      <Avatar {...args} ring size="lg" name="Mia Feng" src={portrait1} style={s.stacked} />
      <Avatar {...args} ring size="lg" name="Ana Souza" src={portrait2} style={s.stacked} />
      <Avatar {...args} ring size="lg" name="Kenji Watanabe" style={s.stacked} />
      <Avatar {...args} ring size="lg" name="Priya Raman" style={s.stacked} />
    </div>
  ),
};

/** The name is printed beside the avatar, so the avatar is hidden from screen readers. */
export const DecorativeNextToAName: Story = {
  name: 'Decorative next to a name',
  render: (args) => (
    <div style={s.person}>
      <Avatar {...args} src={portrait1} decorative />
      <span>{args.name}</span>
    </div>
  ),
};

export const LongAndSingleWordNames: Story = {
  name: 'Long/single-word names',
  render: (args) => (
    <div style={s.row}>
      {[
        'Mia',
        'Maria del Carmen Fernández de la Vega',
        'kenji watanabe',
        'Émile Zola',
        // CJK names show their last two characters.
        '李小龙',
        '王芳',
      ].map((name) => (
        <div key={name} style={s.item}>
          <Avatar {...args} name={name} size="lg" />
          <span>{name}</span>
        </div>
      ))}
    </div>
  ),
};
