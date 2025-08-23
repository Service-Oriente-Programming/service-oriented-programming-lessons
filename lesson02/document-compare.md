🔹 1. Callback

Code:

solveQuadraticEquation(1, -5, 6, (error, solution) => {
    if (error) console.log("Error:", error);
    else console.log("Solution:", solution);
});


Đặc điểm:

Cú pháp: Hàm nhận thêm tham số cuối là callback(error, result).

Xử lý lỗi: Thông qua error ở callback.

Khó khăn: Khi nhiều hàm lồng nhau → sinh ra callback hell.

👉 Phù hợp khi: code nhỏ, ít tầng bất đồng bộ.

🔹 2. Promise

Code:

solveQuadraticEquation(1, -5, 6)
    .then(solution => console.log("Solution:", solution))
    .catch(error => console.log("Error:", error));


Đặc điểm:

Cú pháp: Trả về Promise → dùng .then() để nhận kết quả, .catch() để xử lý lỗi.

Xử lý lỗi: Dùng .catch(), rõ ràng và tách biệt với logic thành công.

Ưu điểm: Hết callback hell, dễ chain nhiều thao tác (.then(...).then(...)).

Nhược điểm: Khi nhiều chain nối tiếp, code vẫn hơi khó đọc.

👉 Phù hợp khi: cần xử lý tuần tự nhiều bước, nhưng chưa cần async/await.

🔹 3. Async/Await

Code:

(async () => {
    try {
        const solution = await solveQuadraticEquation(1, -5, 6);
        console.log("Solution:", solution);
    } catch (error) {
        console.log("Error:", error.message);
    }
})();


Đặc điểm:

Cú pháp: Viết code bất đồng bộ như đồng bộ → dùng await.

Xử lý lỗi: Dùng try...catch, rất quen thuộc với lập trình đồng bộ.

Ưu điểm: Dễ đọc, dễ debug, không bị “callback hell” hay “then chaining”.

Nhược điểm: Chỉ dùng được trong hàm async.

👉 Phù hợp khi: dự án thực tế, nhiều tầng bất đồng bộ, cần code sạch dễ maintain.

📊 Bảng so sánh
| Tiêu chí      | Callback                      | Promise                         | Async/Await                    |
| ------------- | ----------------------------- | ------------------------------- | ------------------------------ |
| **Cú pháp**   | `fn(args, (err, res)=>{})`    | `fn(args).then(...).catch(...)` | `await fn(args)` trong `async` |
| **Xử lý lỗi** | Kiểm tra `err` trong callback | `.catch(error)`                 | `try...catch`                  |
| **Độ dễ đọc** | Khó, dễ bị callback hell      | Trung bình                      | Rõ ràng, gần đồng bộ           |
| **Maintain**  | Khó bảo trì                   | Khá dễ                          | Dễ nhất                        |
| **Ứng dụng**  | Script nhỏ, demo nhanh        | Tác vụ nối tiếp, chuỗi promise  | Dự án thực tế, nhiều async     |
