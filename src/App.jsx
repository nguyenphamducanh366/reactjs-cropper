import { useRef, useState } from "react";
import Cropper from "react-cropper";
import "cropperjs/dist/cropper.css";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  const [image, setImage] = useState(null);
  const cropperRef = useRef(null);
  const [cropData, setCropData] = useState({ x: 0, y: 0, width: 100, height: 100 });

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ["image/png", "image/jpeg"];
      if (!validTypes.includes(file.type)) {
        alert(" Sai Định Dạng! Vui lòng chọn PNG hoặc JPG.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleCrop = () => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      const data = cropper.getData(true);
      setCropData({
        x: Math.round(data.x),
        y: Math.round(data.y),
        width: Math.round(data.width),
        height: Math.round(data.height),
      });
    }
  };

  const handleInputChange = (field, value) => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      const newData = { ...cropData, [field]: Number(value) || 0 };
      setCropData(newData);
      cropper.setData(newData);
    }
  };

  const handleDownload = () => {
    const cropper = cropperRef.current?.cropper;
    if (cropper) {
      const canvas = cropper.getCroppedCanvas();
      if (canvas) {
        const link = document.createElement("a");
        link.href = canvas.toDataURL("image/png");
        link.download = "cropped.png";
        link.click();
      }
    }
  };

  return (
    <div className="container py-4 text-center">
      <h2 className="mb-4"> Phần Mềm Chỉnh Sửa Ảnh</h2>

      <input
        type="file"
        className="form-control w-50 mx-auto mb-3"
        accept="image/png, image/jpeg"
        onChange={handleFileChange}
      />

      {image && (
        <div className="mt-3">
          <Cropper
            src={image}
            style={{ height: 400, width: "100%" }}
            initialAspectRatio={1}
            guides={true}
            ref={cropperRef}
            viewMode={1}
            crop={handleCrop}
          />

          <div className="d-flex justify-content-center gap-3 mt-3">
            <div className="input-group input-group-sm w-auto">
              <span className="input-group-text">X</span>
              <input
                type="number"
                className="form-control"
                value={cropData.x}
                onChange={(e) => handleInputChange("x", e.target.value)}
              />
            </div>

            <div className="input-group input-group-sm w-auto">
              <span className="input-group-text">Y</span>
              <input
                type="number"
                className="form-control"
                value={cropData.y}
                onChange={(e) => handleInputChange("y", e.target.value)}
              />
            </div>

            <div className="input-group input-group-sm w-auto">
              <span className="input-group-text">W</span>
              <input
                type="number"
                className="form-control"
                value={cropData.width}
                onChange={(e) => handleInputChange("width", e.target.value)}
              />
            </div>

            <div className="input-group input-group-sm w-auto">
              <span className="input-group-text">H</span>
              <input
                type="number"
                className="form-control"
                value={cropData.height}
                onChange={(e) => handleInputChange("height", e.target.value)}
              />
            </div>
          </div>

          <button
            className="btn btn-primary mt-3"
            onClick={handleDownload}
          >
             Cắt Ảnh
          </button>
        </div>
      )}
    </div>
  );
}
