import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import RadarChart from '@/components/RadarChart.vue';

describe('RadarChart.vue Pentagon SVG Math Calculation Unit Test Suite', () => {
  it('should render grid elements and polygons properly with default props', () => {
    const defaultValues = [90, 80, 95, 70, 85];
    const wrapper = mount(RadarChart, {
      props: {
        values: defaultValues,
        hoveredIndex: null
      }
    });

    // Verify it contains SVG coordinate anchors
    const svg = wrapper.find('svg');
    expect(svg.exists()).toBe(true);
    expect(svg.attributes('viewBox')).toBe('0 0 300 300');

    // Grid concentric pentagons (should be 5 rings of backgrounds)
    const rings = wrapper.findAll('polygon');
    expect(rings.length).toBe(6); // 5 background rings + 1 skill area polygon

    // Dot markers (should be 5 clickable circles)
    const circles = wrapper.findAll('circle');
    expect(circles.length).toBe(5);
  });

  it('should correctly calculate the uppermost vertex point to point upwards (90 degrees / -PI/2)', () => {
    // Coding (first index = 0) is pointing straight up. X coordinate should be exactly 150 (centerX).
    // Radius = 100, Value = 100% -> Y coordinate should be centerY - radius = 150 - 100 = 50.
    const maxValues = [100, 100, 100, 100, 100];
    const wrapper = mount(RadarChart, {
      props: {
        values: maxValues,
        hoveredIndex: null
      }
    });

    const activePolygon = wrapper.findAll('polygon').at(-1); // Last polygon is the skill fill shape
    expect(activePolygon).toBeDefined();
    
    const pointsStr = activePolygon!.attributes('points');
    expect(pointsStr).toBeDefined();

    const coordinates = pointsStr!.split(' ');
    expect(coordinates.length).toBe(5);

    // The first coordinate pair (first dimension) should correspond to the uppermost node (150, 50)
    const firstPair = coordinates[0].split(',');
    const xCoord = parseFloat(firstPair[0]);
    const yCoord = parseFloat(firstPair[1]);

    expect(xCoord).toBeCloseTo(150, 2);
    expect(yCoord).toBeCloseTo(50, 2);
  });

  it('should emit the correct hover Point index event when circles are triggered', async () => {
    const mockValues = [90, 80, 95, 70, 85];
    const wrapper = mount(RadarChart, {
      props: {
        values: mockValues,
        hoveredIndex: null
      }
    });

    const circles = wrapper.findAll('circle');
    
    // Hover on index 2 (Deployment)
    await circles.at(2)!.trigger('mouseenter');
    expect(wrapper.emitted('hoverPoint')).toBeTruthy();
    expect(wrapper.emitted('hoverPoint')![0]).toEqual([2]);

    // Leave hover
    await circles.at(2)!.trigger('mouseleave');
    expect(wrapper.emitted('hoverPoint')![1]).toEqual([null]);
  });
});
