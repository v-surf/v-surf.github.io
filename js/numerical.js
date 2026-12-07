const methods = ['VGGT', 'MapAnything', 'π³', 'DA3', 'VGGT-Ω', 'NOVA3R', 'Surflo', 'VSurf'];

// Table 1 reports [Chamfer distance, F1 score, normal consistency] in method order.
const datasets = {
  '7-scenes': [
    [1.59, 57.07, 73.81], [1.65, 55.45, 73.73], [1.14, 57.92, 73.16], [1.81, 57.20, 75.04],
    [1.43, 55.52, 73.65], [2.52, 29.76, 54.87], [1.53, 43.14, 58.64], [0.98, 59.89, 76.44],
  ],
  'n-rgbd': [
    [0.43, 80.70, 88.15], [1.30, 55.28, 80.08], [0.43, 79.22, 88.19], [0.46, 81.77, 88.54],
    [0.44, 83.28, 88.65], [1.79, 35.49, 42.66], [1.23, 48.17, 66.51], [0.35, 86.52, 89.98],
  ],
  scannetpp: [
    [0.81, 71.76, 82.68], [1.38, 41.49, 76.49], [0.81, 72.22, 82.46], [0.83, 67.96, 82.72],
    [1.12, 71.95, 81.10], [2.60, 27.18, 55.56], [1.34, 33.44, 61.14], [0.72, 77.84, 84.59],
  ],
  bmvs: [
    [0.61, 73.23, 77.91], [0.54, 71.08, 77.31], [0.54, 76.29, 73.68], [0.57, 75.21, 78.43],
    [0.58, 75.15, 78.50], [1.80, 42.89, 59.18], [1.14, 55.54, 62.73], [0.43, 77.91, 80.17],
  ],
  dtu: [
    [0.44, 80.60, 88.53], [2.10, 40.66, 79.90], [0.40, 81.27, 88.60], [0.40, 81.04, 88.43],
    [0.39, 81.98, 88.47], [2.32, 59.37, 73.35], [0.58, 80.20, 76.16], [0.34, 83.32, 89.41],
  ],
};

const inferenceTimes = [3.4, 2.2, 2.5, 3.1, 1.8, 12.0, 10.4, 2.6];
const qualityMetrics = [
  { title: 'Chamfer distance', lowerIsBetter: true, max: 3, unit: '%', digits: 2 },
  { title: 'F1 score', max: 100, unit: '%', digits: 2 },
  { title: 'Normal consistency', max: 100, unit: '%', digits: 2 },
];
const timeMetric = { title: 'Average inference time', lowerIsBetter: true, max: 15, unit: ' s', digits: 1 };

function chart({title, lowerIsBetter = false, max, unit, digits}, values) {
  const [arrow, directionLabel] = lowerIsBetter ? ['↓', 'Lower is better'] : ['↑', 'Higher is better'];
  const rows = methods.map((method, index) => {
    const value = values[index];
    return `<li class="benchmark-row${method === 'VSurf' ? ' is-vsurf' : ''}">
      <span>${method}</span>
      <span class="benchmark-track" aria-hidden="true"><span style="width: ${100 * value / max}%"></span></span>
      <span class="benchmark-value">${value.toFixed(digits)}${unit}</span>
    </li>`;
  });

  return `<figure class="benchmark-chart">
    <figcaption><h3>${title} <span role="img" aria-label="${directionLabel}">${arrow}</span></h3></figcaption>
    <ul role="list">${rows.join('')}</ul>
    <div class="benchmark-scale" aria-hidden="true"><div><span>0</span><span>${max}${unit}</span></div></div>
  </figure>`;
}

const section = document.querySelector('#numerical-comparison');
const picker = section.querySelector('.benchmark-picker');
const charts = section.querySelector('.benchmark-charts');

function render(dataset) {
  const qualityCharts = qualityMetrics.map((metric, column) =>
    chart(metric, datasets[dataset].map(scores => scores[column]))
  );
  charts.innerHTML = qualityCharts.join('') + chart(timeMetric, inferenceTimes);
}

picker.addEventListener('change', event => render(event.target.value));
render(picker.querySelector('input:checked').value);
