# Credits

The Distributed Data Visualization (DDV) is an open source building block of the
[Prometheus-X](https://prometheus-x.org/) data space, released under the [MIT License](LICENSE)
(© 2025 Prometheus-X).

## Original design and development

- **[Headai](https://headai.com/)**: design and implementation of the visualizer, data formats,
  security and privacy, documentation and example cases. Lead maintainer: Andres Felipe Zapata
  Palacio ([@azapat](https://github.com/azapat)), see [MAINTAINERS](MAINTAINERS).

## Partners of the building block

As described in the [design document](docs/design-document.md#partnerships--roles):

- **Visions**: connector-specific work (consent, contract, catalogue) and data space architecture.
- **EDUNAO** and **IMT**: domain-specific insights, LMS integration, example integration cases,
  UX testing.

## Contributors

Everyone who contributed code, documentation or tests is listed on the
[contributors page](https://github.com/Prometheus-X-association/distributed-datavis/graphs/contributors).

## Third-party software

The DDV is built on open source libraries (d3, d3-hexbin, Bootstrap, Font Awesome, jQuery…).
Their licenses are listed in [NOTICE](NOTICE).

## Showing an attribution in your application

The visualizations do not draw any logo by default, so they can be embedded in any application
without requesting external resources. To display an attribution in the corner of a map, set the
`logo` property (`imageUrl` and/or `text`):

```js
const plot = ddv.visualizers.wordmap.buildWordMap(json, 'hexagon', {
    logo: { text: 'Visualization: Prometheus-X DDV' },
});
```

Prefer a local image (`imageUrl: 'assets/logo.png'`) to a remote one: a remote image is fetched by
every viewer's browser.
