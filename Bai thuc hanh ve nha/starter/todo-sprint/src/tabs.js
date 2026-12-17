/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const total = tasks.length;
  const doneCount = tasks.filter(t => t.done === true).length;
  const activeCount = total - doneCount;
  const normalized = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  const selected = normalized === 'active' || normalized === 'done' ? normalized : 'all';
  const tabs = [
    ['all', `Tất cả (${total})`],
    ['active', `Đang làm (${activeCount})`],
    ['done', `Đã xong (${doneCount})`],
  ];
  return tabs.map(([key, label]) => (key === selected ? `[${label}]` : label)).join(' · ');
}
module.exports = { renderTabs };
