// Panel "Tùy chỉnh kính" đã gỡ khi thiết kế lại giao diện (unslop).
// Giữ file để các trang cũ vẫn tải được; chỉ xóa tùy chỉnh đã lưu để không đè lên màu mới.
(function () {
  'use strict';
  try { localStorage.removeItem('nt_glass_v1'); } catch (e) { }
  document.documentElement.classList.remove('reduce');
})();
