import { fireEvent, render, screen, within } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { App } from './App';
import { RoadmapExplorerFacade, REFERENCE_NORTHSTAR_REGISTRY, WEBHOOK_SAMPLE_PRESETS } from './state/roadmapExplorerFacade';
import { StepInspectorCard } from './components/molecules/StepInspectorCard';
import { WebhookEventCard } from './components/molecules/WebhookEventCard';

it('selects work by tier, promotes a deferred step, and restores the graph', () => {
  render(<App />);
  const filters = within(screen.getByRole('group', { name: 'Filter roadmap steps by tier' }));
  fireEvent.click(filters.getByRole('button', { name: 'moonshot' }));
  const node = screen.getByRole('button', { name: /^rm-006:/ });
  expect(screen.queryByRole('button', { name: /^rm-003:/ })).toBeNull();
  fireEvent.keyDown(node, { key: 'Tab' });
  expect(screen.getByLabelText('Inspecting rm-002')).toBeInTheDocument();
  fireEvent.keyDown(node, { key: 'Enter' });
  fireEvent.click(screen.getByRole('button', { name: 'Promote to Roadmap' }));
  expect(screen.getByLabelText('Inspecting rm-006')).toHaveTextContent('pinned');
  fireEvent.click(filters.getByRole('button', { name: /^all/ }));
  fireEvent.click(screen.getByRole('button', { name: /^rm-003:/ }));
  expect(screen.getByLabelText('Inspecting rm-003')).toBeInTheDocument();
  fireEvent.keyDown(screen.getByRole('button', { name: /^rm-001:/ }), { key: ' ' });
  expect(screen.getByLabelText('Inspecting rm-001')).toBeInTheDocument();
});

it('leaves history untouched for missing steps and promotes only deferred fields', () => {
  const facade = new RoadmapExplorerFacade();
  expect(facade.undo().historyDepth).toBe(1);
  expect(facade.toggleHumanPin('missing').historyDepth).toBe(1);
  expect(facade.promoteStep('missing').historyDepth).toBe(1);
  facade.selectStep(null);
  expect(facade.selectedStep()).toBeNull();
  facade.selectStep('missing');
  expect(facade.selectedStep()).toBeNull();
  for (const id of ['rm-005', 'rm-001']) {
    facade.selectStep(id);
    facade.promoteStep(id);
    expect(facade.selectedStep()).toMatchObject(id === 'rm-005'
      ? { status: 'proposed', horizon: 'next' }
      : { status: 'shipped', horizon: 'now' });
  }
  const empty = new RoadmapExplorerFacade({ ...REFERENCE_NORTHSTAR_REGISTRY, steps: [] });
  expect(empty.selectedStep()).toBeNull();
  render(<StepInspectorCard step={null} onTogglePin={vi.fn()} onPromote={vi.fn()} canUndo={false} onUndo={vi.fn()} />);
  expect(screen.getByLabelText('Step inspector')).toHaveTextContent('Select any node');
});

it('identifies duplicate, rejected and idle sample deliveries', async () => {
  const facade = new RoadmapExplorerFacade();
  for (const preset of WEBHOOK_SAMPLE_PRESETS) {
    expect((await facade.simulateWebhook(preset)).lastWebhookDecision).toBeTruthy();
  }
  const event = facade.snapshot().lastWebhookDecision!;
  const base = { ...event, accepted: false, filteredBotLoop: false, duplicate: false };
  const { rerender } = render(<WebhookEventCard decision={{ ...base, ok: false }} />);
  expect(screen.getByText('rejected')).toBeInTheDocument();
  rerender(<WebhookEventCard decision={{ ...base, ok: true, duplicate: true }} />);
  expect(screen.getByText('duplicate')).toBeInTheDocument();
  rerender(<WebhookEventCard decision={{ ...base, ok: true }} />);
  expect(screen.getByText('noop')).toBeInTheDocument();
});
