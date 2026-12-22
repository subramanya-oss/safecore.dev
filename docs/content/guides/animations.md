---
title: Animations and the explainer
subtitle: Drawings that move, and a tabbed explainer that pairs text with one of them.
updated: Dec 22, 2026
toc: off
copy-page: off
---

Two blocks add motion to a page. Both draw on a canvas, run only while they are on screen, and hold a still frame for people who prefer reduced motion.

## The explainer

A sticky tab list on the left follows the section in view. Each section pairs its text with an animated stage: press the terminal or the code card to run it again.

:::: explainer
=== Inference {cube} visual=endpoint command="endpoint create"
### Accelerating inference from endpoint to engine
Build, serve, and scale inference apps however your workload demands.

- **Serverless model APIs**: OpenAI-compatible endpoints built for out-of-the-box performance.
- **Deploy dedicated inference**: Tune model endpoints for the shape of your traffic on isolated, autoscaling compute.
- **Serve custom stacks**: Bring your entire inference stack. The platform handles the infrastructure.

[Learn more](/docs/guides/components)
=== Sandboxes {layers} visual=sandboxes command=".create()" label="Sandbox.create() launches a fleet of isolated sandboxes."
### Computers for agents
From long running RL rollouts to interactive coding agents, sandboxes are secure, flexible, and built to scale.

- **Built for scale**: Create over a million sandboxes in under a minute, and run up to 1M concurrently.
- **Active-resource pricing**: Skip reserving CPU and memory: burst to your peak and pay only for what you use.
- **Consistently fast**: Sub-second starts on large custom images and at high concurrency.

[Learn more](/docs/guides/components)
=== Training {braces} visual=flow label="Trainer, inference and sandboxes exchange weights, requests and rollout data."
### Reinforcement learning and research at scale
From single-GPU fine-tuning to multi-node runs, capacity and cluster management are handled.

- **Fine-tune on any framework**: RL, SFT, LoRA, full fine-tunes with instant access to the resources you need.
- **Battle-tested OSS infra**: Designed to work out of the box with open source frameworks.
- **Elastic single or multi-node**: Autoscaling, nearly instant access to single or multi-node GPU capacity.

[Learn more](/docs/guides/components)
=== Functions {terminal} visual=functions label="Python code launches a distributed GPU cluster."
### Build complex, compute-heavy applications
Cloud compute that feels like local development. Scale any arbitrary code, anytime you need it.

- **Massively parallel compute**: Fan out over thousands of GPUs, fully parallel, no job orchestration to manage.
- **Async batch jobs**: Spawn async batch processing and long-running work in the background.
- **API gateways**: Turn any function into an HTTPS endpoint that scales with traffic and idles at zero.

[Learn more](/docs/guides/components)
::::

Write each section as `=== Label {icon} visual=name command="text" label="alt text"`, then ordinary Markdown: a `###` title, a paragraph, a list of `- **Title**: text` features and a final link that becomes the pill. Visuals: `endpoint`, `sandboxes`, `flow`, `functions`.

## Standalone animations

`::: gallery` lays drawings out as labelled tiles, one drawing each. Every tile line is `- name | title | caption`; add `| wide` to span the row. A single drawing on its own is `::: animation name`.

### Honeycomb shapes

::: gallery 4
- hero | All four shapes | The page-header set in one row. Move the pointer over it to turn them. | wide
- cube | Frame | Twelve bars lit by a key and a fill light.
- stack | Slabs | Three slabs with air between them.
- cluster | Corner cubes | Eight cubes seen corner-on read as seven.
- steps | Stair | Four blocks, one bright face.
:::

### Line art

::: gallery 3
- orbit | Orbit | Six nodes turning around a square.
- layers | Layers | Three isometric planes with a lit corner.
- hexcube | Hex cube | A hexagon of nodes around a turning cube.
- fan | Fan | Curves pour into a bracket and three arrows leave it.
- chip | Chip | A slab with a fan on top, ghost slabs below.
- sphere | Sphere | Meridians sway around an equator.
:::

### Live data

::: gallery 3
- map | Regions | A dotted world with pulsing regions and one label.
- chart | Line chart | A live series that scrolls; the latest value pulses.
- log | Audit log | New rows slide in at the top.
- scatter | Scatter | A quiet field where a few shapes light up.
:::

### Fields and flows

::: gallery 3
- batch | Batch jobs | Dots travel into a tray of chips; a green streak leaves.
- grid | Container wave | A wave of containers lights up from the centre.
- endpoint | Endpoint | Requests fly in from the edges; rings answer.
- flow | Flow | Trainer, inference and sandboxes pass load around.
- functions | Functions | A code card typing out over a field of dots.
:::

## Options

| Visual | What it shows |
| --- | --- |
| `cube`, `stack`, `steps` | Dotted shapes that turn slowly; moving the pointer over them speeds them up |
| `cluster` | Hexagon nodes that drift apart and back together |
| `orbit`, `layers`, `hexcube`, `fan`, `chip`, `sphere` | Line art with nodes that pulse in turn |
| `map` | A dotted world map; regions pulse and one carries a label |
| `chart` | A live line chart with a pulsing latest value |
| `log` | A table whose new rows slide in at the top |
| `batch` | Dots travel into a tray of chips; a green streak leaves |
| `scatter` | A quiet field of shapes where a few light up for a moment |
| `grid` | A field of dots; a wave of containers lights up from the centre |
| `endpoint` | Requests fly in from the edges to one point; rings answer |
| `flow` | Three boxes of cells with a wave running through them |
| `functions` | A code card typing out over a field of dots |
