const express = require("express");
const cors = require("cors");
const { centerInfo, courses } = require("./data/mockData");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Trang chủ giới thiệu các endpoint hiện có
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Chào mừng đến với API Trung tâm Đào tạo Tin học",
    endpoints: [
      { method: "GET", path: "/health", description: "Kiểm tra trạng thái Server" },
      { method: "GET", path: "/api/center", description: "Lấy thông tin trung tâm" },
      {
        method: "GET",
        path: "/api/courses",
        description: "Danh sách khóa học (hỗ trợ ?status=true hoặc ?status=false)",
      },
      {
        method: "GET",
        path: "/api/courses/search?name=React",
        description: "Tìm kiếm khóa học theo tên (không phân biệt hoa/thường)",
      },
      {
        method: "GET",
        path: "/api/courses/:id",
        description: "Xem chi tiết khóa học theo mã id",
      },
    ],
  });
});

// Chức năng 1: Kiểm tra trạng thái Server
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server đang hoạt động bình thường",
    timestamp: new Date().toISOString(),
  });
});

// Chức năng 2: Lấy thông tin trung tâm
app.get("/api/center", (req, res) => {
  res.status(200).json(centerInfo);
});

// Chức năng 3: Hiển thị danh sách khóa học (hỗ trợ lọc các khóa đang mở)
app.get("/api/courses", (req, res) => {
  const rawFilter =
    req.query.status !== undefined ? req.query.status : req.query.open;

  if (rawFilter !== undefined) {
    const normalized = String(rawFilter).trim().toLowerCase();

    if (["true", "1", "open"].includes(normalized)) {
      return res.status(200).json(courses.filter((c) => c.status === true));
    }

    if (["false", "0", "closed"].includes(normalized)) {
      return res.status(200).json(courses.filter((c) => c.status === false));
    }

    return res.status(400).json({
      message:
        "Tham số lọc trạng thái không hợp lệ. Vui lòng dùng true hoặc false (ví dụ: ?status=true).",
    });
  }

  return res.status(200).json(courses);
});

// Chức năng 5: Tìm kiếm khóa học theo tên (đặt trước route /:id)
app.get("/api/courses/search", (req, res) => {
  const rawName = req.query.name;
  const keyword = rawName !== undefined ? String(rawName).trim() : "";

  if (!keyword) {
    return res.status(400).json({
      message:
        "Vui lòng nhập từ khóa tên khóa học cần tìm (ví dụ: /api/courses/search?name=React).",
    });
  }

  const lowerKeyword = keyword.toLowerCase();
  const results = courses.filter((c) =>
    c.courseName.toLowerCase().includes(lowerKeyword)
  );

  if (results.length === 0) {
    return res.status(404).json({
      message: `Không tìm thấy khóa học nào với từ khóa "${keyword}"`,
      data: [],
    });
  }

  return res.status(200).json(results);
});

// Chức năng 4: Xem chi tiết khóa học theo mã id
app.get("/api/courses/:id", (req, res) => {
  const rawId = req.params.id;

  if (!/^\d+$/.test(rawId) || Number(rawId) <= 0) {
    return res.status(400).json({
      message: "Mã khóa học (id) không hợp lệ. Vui lòng nhập số nguyên dương.",
    });
  }

  const id = Number(rawId);
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return res.status(404).json({
      message: `Không tìm thấy khóa học với mã id = ${id}`,
    });
  }

  return res.status(200).json(course);
});

// Xử lý đường dẫn không tồn tại
app.use((req, res) => {
  res.status(404).json({
    message: `Không tìm thấy đường dẫn ${req.method} ${req.originalUrl}`,
  });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại cổng ${PORT}`);
});
