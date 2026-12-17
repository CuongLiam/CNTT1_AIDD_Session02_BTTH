# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | 38dfe85 | Hỏi trước (Manual) | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thay thân hàm filterByStatus trong src/filters.js; 4 test cũ và 3 test phần A qua; kiểm tra node -e với ' Done ' ra T3, undefined/null/123 trả mảng mới đủ 6 việc, done='false'/1 được tính là chưa xong. |
| 2 | B | 50930c5 | Hỏi trước (Manual) | src/report.js | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm require todayLocal và thân countOverdueByAssignee trong src/report.js; 4 test cũ, 3 test phần A và 2 test phần B đều qua; kiểm tra node -e lúc 00:30 ngày 08/12 (kể cả TZ=UTC và TZ=America/New_York) ra { Nam: 2, Linh: 1, 'Chưa giao': 1 }, now không hợp lệ ném đúng lỗi 'Thời điểm không hợp lệ'. |
| 3 | C | 7965141 | Hỏi trước (Manual) | src/tasks.js | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thay thân hàm renameTask trong src/tasks.js; 4 test cũ, 3 test phần A, 2 test phần B và 3 test phần C đều qua; kiểm tra node -e với '   '/123/null, chuỗi 61 ký tự, mã T99 ném đúng thông báo và danh sách gốc giữ nguyên. |
| - | D | 34ea9f1 | Không dùng agent | src/tabs.js | tests 14, pass 14, fail 0 | Giữ | Tự viết hàm renderTabs trong src/tabs.js; chạy npm test đạt 14/14 (0 lỗi); kiểm tra node -e với 'ACTIVE', '  dOnE  ', null, 123 và dữ liệu done='false'/1 cho đúng định dạng thẻ và số đếm. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Chỉ sửa hàm `filterByStatus(tasks, status)` trong `src/filters.js`. Trả về mảng mới giữ nguyên thứ tự, không làm thay đổi danh sách hay từng việc đầu vào: `'all'` lấy mọi việc, `'active'` lấy việc chưa xong (`done !== true`, kể cả `'false'`, `1`, thiếu `done`), `'done'` lấy việc đã xong (`done === true`). Chuẩn hóa `status` bằng bỏ khoảng trắng hai đầu và không phân biệt hoa thường; mọi giá trị khác (kể cả không truyền, `null`, số) trả mọi việc và không ném lỗi. Không sửa tệp khác.

### Lượt 2

Chỉ sửa hàm `countOverdueByAssignee(tasks, now)` trong `src/report.js`. Dùng `todayLocal(now)` từ `./filters` theo giờ máy để đếm số việc quá hạn của từng người (chỉ giữ người có ít nhất 1 việc quá hạn, không ai trả `{}`). Việc quá hạn là việc chưa xong (`done !== true`) có hạn `due` dạng `YYYY-MM-DD` trước ngày hôm nay (bỏ qua hạn rỗng/`null`/thiếu `due`); tên người bỏ khoảng trắng hai đầu, rỗng/`null`/thiếu `assignee` thì tính vào `'Chưa giao'`. Nếu `now` không phải `Date` hợp lệ thì ném `Error('Thời điểm không hợp lệ')`. Không đổi `tasks` và không sửa tệp khác.

### Lượt 3

Chỉ sửa hàm `renameTask(list, id, newTitle)` trong `src/tasks.js`. Trả về mảng mới với việc có mã `id` mang `title` mới đã bỏ khoảng trắng hai đầu, các trường và các việc khác cùng danh sách gốc giữ nguyên. Ném `Error` với đúng thông báo: `'Tiêu đề phải là chuỗi khác rỗng'` khi `newTitle` không phải chuỗi hoặc rỗng sau khi trim; `'Tiêu đề tối đa 60 ký tự'` khi dài hơn 60 ký tự sau trim; `'Không có việc ' + id` khi không tìm thấy mã `id`. Không sửa tệp khác.
