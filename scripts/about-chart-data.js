function toArray(collection) {
  if (!collection) return [];
  if (Array.isArray(collection)) return collection;
  if (typeof collection.toArray === 'function') return collection.toArray();
  return [];
}

function toDate(value) {
  if (!value) return null;
  if (typeof value.toDate === 'function') return value.toDate();
  return new Date(value);
}

function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatMonth(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

function addMonths(date, months) {
  const next = new Date(date);
  next.setMonth(next.getMonth() + months);
  return next;
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function countMapToSortedArray(map) {
  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value || a.name.localeCompare(b.name, 'zh-CN'));
}

function getFirstCategoryName(post) {
  const categories = toArray(post.categories);
  if (!categories.length) return '未分类';

  const root = categories.find(item => !item.parent) || categories[0];
  return root.name || root.slug || '未分类';
}

hexo.extend.generator.register('about_chart_data', function (locals) {
  const posts = toArray(locals.posts).filter(post => post.published !== false);
  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const monthStart = new Date(now.getFullYear(), now.getMonth() - 5, 1);
  const months = Array.from({ length: 6 }, (_, index) => formatMonth(addMonths(monthStart, index)));
  const postCounts = months.map(() => 0);

  const dailyCounts = {};
  const categoryCounts = {};
  const tagCounts = {};

  posts.forEach(post => {
    const date = toDate(post.date);
    if (date && !Number.isNaN(date.getTime())) {
      const month = formatMonth(date);
      const monthIndex = months.indexOf(month);
      if (monthIndex >= 0) postCounts[monthIndex] += 1;

      const day = formatDate(date);
      dailyCounts[day] = (dailyCounts[day] || 0) + 1;
    }

    const categoryName = getFirstCategoryName(post);
    categoryCounts[categoryName] = (categoryCounts[categoryName] || 0) + 1;

    toArray(post.tags).forEach(tag => {
      const tagName = tag.name || tag.slug;
      if (!tagName) return;
      tagCounts[tagName] = (tagCounts[tagName] || 0) + 1;
    });
  });

  const sortedCategories = countMapToSortedArray(categoryCounts);
  const topCategories = sortedCategories.slice(0, 6);
  const otherCategoryTotal = sortedCategories.slice(6).reduce((sum, item) => sum + item.value, 0);
  if (otherCategoryTotal > 0) topCategories.push({ name: '其他', value: otherCategoryTotal });

  const end = new Date(now);
  const start = addDays(end, -364);
  const filteredDailyCounts = {};
  Object.entries(dailyCounts).forEach(([date, count]) => {
    if (date >= formatDate(start) && date <= formatDate(end)) filteredDailyCounts[date] = count;
  });

  const data = {
    postTotal: posts.length,
    tagTotal: Object.keys(tagCounts).length,
    categoryTotal: Object.keys(categoryCounts).length,
    months,
    postCounts,
    categories: topCategories,
    tags: countMapToSortedArray(tagCounts).slice(0, 8),
    heatmap: {
      start: formatDate(start),
      end: formatDate(end),
      dailyCounts: filteredDailyCounts
    }
  };

  return {
    path: 'js/about-chart-data.js',
    data: `window.__ABOUT_CHART_DATA__=${JSON.stringify(data, null, 2)};\n`
  };
});
