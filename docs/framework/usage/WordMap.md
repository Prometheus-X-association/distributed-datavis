# WordMap Usage

**HTML Section**

```
<div id="mindmap"></div>
```

**Javascript Section**

```
const plotType = 'hexagon';
const props = { width : 1200 , height : 800 };

plot = ddv.visualizers.wordmap.buildWordMap(json, plotType, props);
ddv.data.digitalTwin.colors.setColorsToMindMap(plot);
plot.attachOn('div#mindmap')
plot.refresh();
```

**Logo / attribution (optional)**

No logo is drawn by default. To show an attribution in the bottom-right corner of the map, set the
`logo` property with an image URL and/or a short text. See [CREDITS.md](../../../CREDITS.md).

```
const props = { width : 1200 , height : 800 , logo : { imageUrl : 'assets/logo.png' , text : '© My organization' } };
```
