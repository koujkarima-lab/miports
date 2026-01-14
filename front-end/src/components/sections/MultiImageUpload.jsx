import React, { useState } from "react";
import axios from "axios";

const MultiImageUpload = () => {
  // نخزن الصور المختارة
  const [files, setFiles] = useState([]);

  // نخزن روابط الصور بعد الرفع
  const [uploadedImages, setUploadedImages] = useState([]);

  // عند اختيار الصور
  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  // عند الضغط على زر الرفع
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (files.length === 0) {
      alert("اختاري صورًا أولاً");
      return;
    }

    const formData = new FormData();

    // نضع كل صورة في الصندوق (FormData)
    files.forEach((file) => {
      formData.append("images", file);
    });

    try {
      const res = await axios.post(
        "http://localhost:5000/api/upload-multiple",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // نخزن روابط الصور
      setUploadedImages(res.data.imageUrls);
      alert("تم رفع الصور بنجاح 🎉");
    } catch (error) {
      console.error(error);
      alert("حدث خطأ أثناء رفع الصور");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>رفع عدة صور</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
        />
        <br /><br />
        <button type="submit"> Add img </button>
      </form>

      <hr />

      <h3> Done </h3>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {uploadedImages.map((url, index) => (
          <img
            key={index}
            src={`http://localhost:5000${url}`}
            alt="uploaded"
            width="150"
            style={{ borderRadius: "8px" }}
          />
        ))}
      </div>
    </div>
  );
};

export default MultiImageUpload;
