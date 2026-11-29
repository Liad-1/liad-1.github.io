/** A Desmos variable (an expression like `k_{1}=1`) exposed as a slider on the site. */
export interface SimVariable {
  /** The variable's name as Desmos writes it, e.g. 'k_{1}'. */
  name: string;
  /** Label shown on the site (HTML allowed, e.g. 'k<sub>1</sub>'). */
  label: string;
  hint?: string;
  min: number;
  max: number;
  step: number;
}

export interface Simulation {
  /** URL segment for the launch page: /simulations/<slug>/ */
  slug: string;
  title: string;
  description: string;
  tags: string[];
  /** The ID at the end of the Desmos link: desmos.com/calculator/<desmosId> */
  desmosId: string;
  /** Variables shown as sliders. Their starting values come from the Desmos graph. */
  variables: SimVariable[];
  /** The time variable, animated by Play. `period` is LaTeX that Desmos evaluates (the slider's max). */
  time?: { name: string; label: string; period: string };
  /** Values computed by the graph and shown live, e.g. ω. */
  readouts?: { label: string; latex: string }[];
}

/** Desmos API key (https://www.desmos.com/my-api). It is public by design: it ships in the page. */
export const DESMOS_API_KEY = '62a5ca2820f147c59e15933301930cb3';
export const DESMOS_API_URL = `https://www.desmos.com/api/v1.12/calculator.js?apiKey=${DESMOS_API_KEY}`;

export const simulations: Simulation[] = [
  {
    slug: 'mass-on-two-springs',
    title: 'Mass on Two Springs',
    description:
      'A mass anchored to the points (0, 0) and (d, 0) by two springs, k₁ and k₂, oscillating in 2D with ω = √((k₁+k₂)/m) and tracing an ellipse around its equilibrium point.',
    tags: ['Desmos', 'Classical mechanics', 'Oscillations'],
    desmosId: 'fn5589yzn3',
    variables: [
      { name: 'k_{1}', label: 'k<sub>1</sub>', hint: 'spring 1 constant', min: 0.1, max: 10, step: 0.1 },
      { name: 'k_{2}', label: 'k<sub>2</sub>', hint: 'spring 2 constant', min: 0.1, max: 10, step: 0.1 },
      { name: 'm', label: 'm', hint: 'mass', min: 0.1, max: 10, step: 0.1 },
      { name: 'd', label: 'd', hint: 'distance between anchors', min: 0, max: 12, step: 0.1 },
      { name: 'A_{x}', label: 'A<sub>x</sub>', hint: 'x sine amplitude', min: -10, max: 10, step: 0.1 },
      { name: 'B_{x}', label: 'B<sub>x</sub>', hint: 'x cosine amplitude', min: -10, max: 10, step: 0.1 },
      { name: 'A_{y}', label: 'A<sub>y</sub>', hint: 'y sine amplitude', min: -10, max: 10, step: 0.1 },
      { name: 'B_{y}', label: 'B<sub>y</sub>', hint: 'y cosine amplitude', min: -10, max: 10, step: 0.1 },
    ],
    time: { name: 's', label: 't', period: '\\frac{2\\pi}{w}' },
    readouts: [
      { label: 'ω', latex: 'w' },
      { label: 'Period', latex: '\\frac{2\\pi}{w}' },
    ],
  },
  {
    slug: 'falling-ladder',
    title: 'Falling Ladder',
    description:
      'A ladder sliding down a wall: its top stays on the wall (the y-axis) and its foot on the floor (the x-axis) as its angle θ from the wall grows from 0 to π/2.',
    tags: ['Desmos', 'Classical mechanics', 'Kinematics'],
    desmosId: 'ztoysefbgf',
    variables: [{ name: 'L', label: 'L', hint: 'sets the ladder length', min: 0.5, max: 6, step: 0.1 }],
    time: { name: 't', label: 'θ', period: '\\frac{\\pi}{2}' },
  },
];

export const desmosUrl = (s: Simulation) => `https://www.desmos.com/calculator/${s.desmosId}`;

/** Fetch a saved graph's state from Desmos (at build time). */
export async function fetchDesmosState(s: Simulation): Promise<unknown> {
  const res = await fetch(desmosUrl(s), { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`Desmos graph ${s.desmosId}: HTTP ${res.status}`);
  const { state } = (await res.json()) as { state: unknown };
  return state;
}
