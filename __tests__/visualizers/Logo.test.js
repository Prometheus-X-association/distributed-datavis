import * as d3Core from 'd3';
import { hexbin as d3hexbin } from 'd3-hexbin';

const d3 = { ...d3Core, hexbin: d3hexbin };
global.d3 = d3;

import * as ddv from '../../src/index.js';

// Jest Dependencies - Configuration JSDOM
import { TextEncoder, TextDecoder } from 'util';
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

import { digitalTwinJson } from '../samples/DigitalTwin.sample.js';

function buildMap(containerId, props) {
    d3.select('body').append('div').attr('id', containerId);
    const plot = ddv.visualizers.wordmap.buildWordMap(digitalTwinJson, 'hexagon', { width: 800, height: 600, ...props });
    plot.attachOn(`div#${containerId}`);
    plot.refresh();
    return d3.select(`div#${containerId}`);
}

describe('Logo', () => {
    test('No logo and no external image by default', () => {
        const visual = buildMap('mapWithoutLogo', {});
        expect(visual.selectAll('svg.logo').size()).toBe(0);
        expect(visual.selectAll('img').size()).toBe(0);
    });

    test('Logo drawn when the logo property is set', () => {
        const visual = buildMap('mapWithLogo', { logo: { imageUrl: 'logo.png', text: '© Example' } });
        expect(visual.selectAll('svg.logo').size()).toBe(1);
        expect(visual.select('svg.logo img').attr('src')).toBe('logo.png');
        expect(visual.select('svg.logo p').text()).toBe('© Example');
    });

    test('Text only logo does not request any image', () => {
        const visual = buildMap('mapWithTextLogo', { logo: { text: 'Made with DDV' } });
        expect(visual.selectAll('svg.logo').size()).toBe(1);
        expect(visual.selectAll('svg.logo img').size()).toBe(0);
        expect(visual.select('svg.logo p').text()).toBe('Made with DDV');
    });

    test('A map configured with a logo does not pass it on to the next maps', () => {
        buildMap('firstMapWithLogo', { logo: { imageUrl: 'logo.png', text: '© Example' } });
        const visual = buildMap('nextMapWithoutLogo', {});
        expect(visual.selectAll('svg.logo').size()).toBe(0);
        expect(ddv.visualizers.wordmap.HexagonMap.getDefaultProperties().logo).toEqual({});
    });

    test('Logo text is not interpreted as HTML', () => {
        const visual = buildMap('mapWithHtmlText', { logo: { text: '<b>bold</b>' } });
        expect(visual.selectAll('svg.logo b').size()).toBe(0);
        expect(visual.select('svg.logo p').text()).toBe('<b>bold</b>');
    });
});
