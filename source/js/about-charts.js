(function () {
  function parseDate(value) {
    return new Date(value + 'T00:00:00');
  }

  function formatDate(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addDays(date, days) {
    const next = new Date(date);
    next.setDate(next.getDate() + days);
    return next;
  }

  function getMondayIndex(date) {
    return (date.getDay() + 6) % 7;
  }

  function getLevel(count) {
    if (!count) return 0;
    if (count === 1) return 1;
    if (count <= 3) return 2;
    if (count <= 10) return 3;
    return 4;
  }

  function updateSummary(data) {
    const statLinks = document.querySelectorAll('.about-stats .about-stat');
    const values = [data.postTotal, data.tagTotal, data.categoryTotal];
    statLinks.forEach((item, index) => {
      const value = item.querySelector('strong');
      if (value && values[index] !== undefined) value.textContent = values[index];
    });
  }

  function renderHeatmap(data) {
    const heatmap = data && data.heatmap;
    const container = document.getElementById('about-post-heatmap');
    if (!heatmap || !container) return;

    const start = parseDate(heatmap.start);
    const end = parseDate(heatmap.end);
    const days = [];
    for (let current = new Date(start); current <= end; current = addDays(current, 1)) {
      days.push(new Date(current));
    }

    const offset = getMondayIndex(start);
    const totalCells = offset + days.length;
    const weekCount = Math.ceil(totalCells / 7);
    container.style.gridTemplateColumns = `repeat(${weekCount}, 13px)`;
    container.innerHTML = '';

    for (let i = 0; i < offset; i++) {
      const blank = document.createElement('span');
      blank.className = 'about-heatmap-cell is-empty';
      container.appendChild(blank);
    }

    days.forEach(day => {
      const key = formatDate(day);
      const count = heatmap.dailyCounts[key] || 0;
      const cell = document.createElement('span');
      cell.className = `about-heatmap-cell level-${getLevel(count)}`;
      cell.title = `${key} 发布 ${count} 篇文章`;
      cell.setAttribute('aria-label', cell.title);
      if (key === heatmap.end) cell.classList.add('is-today');
      container.appendChild(cell);
    });

    const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
    const months = document.querySelector('.about-heatmap-months');
    if (months) {
      months.style.gridTemplateColumns = `repeat(${weekCount}, 13px)`;
      months.innerHTML = '';
      const shown = new Set();
      days.forEach((day, index) => {
        const key = `${day.getFullYear()}-${day.getMonth()}`;
        if (day.getDate() <= 7 && !shown.has(key)) {
          shown.add(key);
          const label = document.createElement('span');
          label.textContent = monthNames[day.getMonth()];
          label.style.gridColumn = String(Math.floor((offset + index) / 7) + 1);
          months.appendChild(label);
        }
      });
    }

    const range = document.querySelector('.about-heatmap-range');
    if (range) range.textContent = `${heatmap.start} 至 ${heatmap.end}`;
  }

  function init() {
    const data = window.__ABOUT_CHART_DATA__;
    if (!data) return;

    updateSummary(data);
    renderHeatmap(data);
    if (!window.echarts) return;

    const commonGrid = { left: 38, right: 18, top: 48, bottom: 34 };
    const textColor = getComputedStyle(document.documentElement).getPropertyValue('--font-color') || '#344052';
    const line = document.getElementById('about-posts-chart');
    const pie = document.getElementById('about-categories-chart');
    const bar = document.getElementById('about-tags-chart');

    if (line) {
      const oldChart = echarts.getInstanceByDom(line);
      if (oldChart) oldChart.dispose();
      echarts.init(line).setOption({
        title: { text: '文章发布统计图', left: 'center', textStyle: { fontSize: 14, color: textColor } },
        tooltip: { trigger: 'axis' },
        grid: commonGrid,
        xAxis: { type: 'category', data: data.months, axisLabel: { fontSize: 11 } },
        yAxis: { type: 'value', splitLine: { lineStyle: { color: 'rgba(148,163,184,.28)' } } },
        series: [{ type: 'line', data: data.postCounts, smooth: true, symbolSize: 7, lineStyle: { color: '#6c63ff', width: 2 }, itemStyle: { color: '#20c997' }, areaStyle: { color: 'rgba(108,99,255,.12)' } }]
      });
    }

    if (pie) {
      const oldChart = echarts.getInstanceByDom(pie);
      if (oldChart) oldChart.dispose();
      echarts.init(pie).setOption({
        title: { text: '文章分类统计图', left: 'center', textStyle: { fontSize: 14, color: textColor } },
        tooltip: { trigger: 'item' },
        legend: { type: 'scroll', orient: 'vertical', right: 0, top: 48, bottom: 10, textStyle: { fontSize: 11, color: textColor } },
        series: [{ type: 'pie', radius: ['34%', '64%'], center: ['40%', '58%'], data: data.categories, label: { fontSize: 11, formatter: '{b}' }, itemStyle: { borderColor: '#fff', borderWidth: 2 } }]
      });
    }

    if (bar) {
      const oldChart = echarts.getInstanceByDom(bar);
      if (oldChart) oldChart.dispose();
      echarts.init(bar).setOption({
        title: { text: 'Top8标签统计图', left: 'center', textStyle: { fontSize: 14, color: textColor } },
        tooltip: { trigger: 'axis' },
        grid: commonGrid,
        xAxis: { type: 'category', data: data.tags.map(i => i.name), axisLabel: { fontSize: 10, interval: 0, rotate: 25 } },
        yAxis: { type: 'value', splitLine: { lineStyle: { color: 'rgba(148,163,184,.28)' } } },
        series: [{ type: 'bar', data: data.tags.map(i => i.value), barWidth: 18, itemStyle: { color: '#74c9ed', borderRadius: [5, 5, 0, 0] }, markLine: { symbol: 'none', lineStyle: { type: 'dashed', color: '#c084fc' }, data: [{ type: 'average', name: '平均值' }] } }]
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  document.addEventListener('pjax:complete', init);
  window.addEventListener('resize', function () {
    ['about-posts-chart', 'about-categories-chart', 'about-tags-chart'].forEach(id => {
      const el = document.getElementById(id);
      const chart = el && echarts.getInstanceByDom(el);
      if (chart) chart.resize();
    });
  });
})();
