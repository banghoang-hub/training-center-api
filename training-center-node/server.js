const express = require("express");
const courses = require("./data/courses");
console.log("Dữ liệu:", courses);
console.log("Kiểu dữ liệu:", typeof courses);
console.log("Có phải mảng:", Array.isArray(courses));
console.log("Có hàm find:", typeof courses.find);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Thông tin trung tâm
const center = {
    name: "Trung tâm Tin học ABC",
    address: "TP. Hồ Chí Minh",
    phone: "0901234567",
    email: "contact@abc.edu.vn"
};

// API 1: Kiểm tra trạng thái Server
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is running"
    });
});

// API 2: Lấy thông tin trung tâm
app.get("/api/center", (req, res) => {
    res.status(200).json({
        success: true,
        data: center
    });
});

// API 3: Hiển thị danh sách khóa học
app.get("/api/courses", (req, res) => {
    const { status } = req.query;

    let result = courses;

    // Lọc khóa học đang mở
    if (status === "true") {
        result = courses.filter(course => course.status === true);
    }

    res.status(200).json({
        success: true,
        total: result.length,
        data: result
    });
});

// API 5: Tìm kiếm khóa học theo tên
// Phải đặt trước API /api/courses/:id
app.get("/api/courses/search", (req, res) => {
    const { name } = req.query;

    if (!name || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: "Vui lòng nhập tên khóa học cần tìm"
        });
    }

    const keyword = name.trim().toLowerCase();

    const result = courses.filter(course =>
        course.courseName.toLowerCase().includes(keyword)
    );

    res.status(200).json({
        success: true,
        total: result.length,
        data: result
    });
});

// API 4: Xem chi tiết khóa học
app.get("/api/courses/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: "Mã khóa học không hợp lệ"
        });
    }

    const course = courses.find(item => item.id === id);

    if (!course) {
        return res.status(404).json({
            success: false,
            message: "Không tìm thấy khóa học"
        });
    }

    res.status(200).json({
        success: true,
        data: course
    });
});

// Khởi động Server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at port ${PORT}`);
});
