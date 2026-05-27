import { describe, it, expect, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import Terminal from '@/components/Terminal.vue';

// Mock vue-router so that it does not crash when executing commands
const mockPush = vi.fn();
vi.mock('vue-router', () => ({
  useRouter: () => ({
    push: mockPush
  })
}));

describe('Terminal.vue CLI Unit Test Suite', () => {
  it('should initialize with welcome messages successfully', () => {
    const wrapper = mount(Terminal);
    
    // Check if the greeting text or command tips exist
    const contentText = wrapper.text();
    expect(contentText).toContain('Cyber-Resume Terminal');
    expect(contentText).toContain('Type "help"');
  });

  it('should display the available commands catalog when "help" is executed', async () => {
    const wrapper = mount(Terminal);
    const input = wrapper.find('input');
    
    // Type help and press enter
    await input.setValue('help');
    await input.trigger('keyup.enter');
    
    const logsText = wrapper.find('div').text();
    expect(logsText).toContain('help:');
    expect(logsText).toContain('skills:');
    expect(logsText).toContain('projects:');
    expect(logsText).toContain('clear:');
  });

  it('should empty the console logs when "clear" command is triggered', async () => {
    const wrapper = mount(Terminal);
    const input = wrapper.find('input');
    
    // Trigger clear
    await input.setValue('clear');
    await input.trigger('keyup.enter');
    
    // Since logs are cleared, only the guest shell path might remain in the input bar or DOM
    const logsContainer = wrapper.find('div.overflow-y-auto');
    expect(logsContainer.text()).toBe('');
  });

  it('should correctly trigger router push when a routing command is entered', async () => {
    vi.useFakeTimers();
    const wrapper = mount(Terminal);
    const input = wrapper.find('input');
    
    // Run projects command
    await input.setValue('projects');
    await input.trigger('keyup.enter');
    
    // Wait for the setTimeout redirection trigger
    vi.runAllTimers();
    
    expect(mockPush).toHaveBeenCalledWith('/projects');
    vi.useRealTimers();
  });
});
