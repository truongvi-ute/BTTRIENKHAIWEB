const centerInfo = {
  name: "Trung tâm Đào tạo Tin học Công Nghệ Số",
  address: "01 Võ Văn Ngân, Phường Linh Chiểu, TP. Thủ Đức, TP.HCM",
  phone: "028 3896 8641",
  email: "lienhe@tinhoccongngheso.edu.vn",
};

const courses = [
  {
    id: 1,
    courseName: "Lập trình ReactJS từ cơ bản đến nâng cao",
    duration: 45,
    tuition: 3800000,
    description:
      "Xây dựng giao diện web hiện đại với React, Hooks, React Router và gọi REST API.",
    status: true,
  },
  {
    id: 2,
    courseName: "Backend Node.js & Express",
    duration: 40,
    tuition: 3500000,
    description:
      "Phát triển RESTful API với Node.js, Express và triển khai ứng dụng lên Render.",
    status: true,
  },
  {
    id: 3,
    courseName: "JavaScript ES6+ chuyên sâu",
    duration: 30,
    tuition: 2500000,
    description:
      "Nắm vững lập trình bất đồng bộ, Promise, Async/Await, Closure và xử lý DOM.",
    status: true,
  },
  {
    id: 4,
    courseName: "Cơ sở dữ liệu MongoDB thực chiến",
    duration: 32,
    tuition: 2800000,
    description:
      "Thiết kế schema NoSQL, truy vấn Aggregation và tối ưu chỉ mục với MongoDB.",
    status: false,
  },
  {
    id: 5,
    courseName: "Lập trình React Native đa nền tảng",
    duration: 48,
    tuition: 4200000,
    description:
      "Phát triển ứng dụng di động iOS và Android bằng React Native và Expo.",
    status: false,
  },
  {
    id: 6,
    courseName: "Thiết kế giao diện Web HTML5, CSS3 & Tailwind",
    duration: 36,
    tuition: 2600000,
    description:
      "Xây dựng bố cục Responsive với Flexbox, Grid và Tailwind CSS chuẩn UI/UX.",
    status: true,
  },
];

module.exports = {
  centerInfo,
  courses,
};
