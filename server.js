// server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// استضافة الملفات الثابتة (لو حابة تحطي الموقع نفسه في نفس السيرفر)
app.use(express.static("public"));

// API استقبال الطلبات من الموقع (العملاء)
app.post("/api/orders", (req, res) => {
  const order = req.body;

  if (!order.pubgId || !order.whatsApp) {
    return res.status(400).json({
      success: false,
      message: "البيانات غير مكتملة",
    });
  }

  // هنا مؤقتاً هنطبع الطلب في الـ log بس
  console.log("طلب جديد:", order);

  // رد للفرونت
  res.json({
    success: true,
    message: "تم استلام الطلب بنجاح على السيرفر",
    order,
  });
});

// Endpoint بسيط للتجربة
app.get("/", (req, res) => {
  res.send("✅ Backend مسعودي للشحن شغال تمام");
});

// البورت (Render يبعته من ENV)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
