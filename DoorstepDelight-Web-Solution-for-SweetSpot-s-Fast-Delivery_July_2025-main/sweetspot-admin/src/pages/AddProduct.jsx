import React, { useState } from "react";

const AddProduct = () => {
  const [form, setForm] = useState({
    name: "",
    info: "",
    eggOption: "Both",
    weightRange: [],
    pricePerHalfKg: "",
    image: null, // store uploaded image
  });
  const [preview, setPreview] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, image: file });
      setPreview(URL.createObjectURL(file)); // preview the image
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Form Data:", form);

    setShowPopup(true);
    setForm({
      name: "",
      info: "",
      eggOption: "Both",
      weightRange: [],
      pricePerHalfKg: "",
      image: null,
    });
    setPreview(null);

    setTimeout(() => setShowPopup(false), 3000);
  };

  return (
    <div className="px-6 py-4 flex justify-center">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-semibold font-[Parastoo] text-[rgba(79,79,79,0.8)] mb-6 text-center">
          🍰 Add New Product
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
        >
          {/* Product Name */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Product Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-[rgba(224,99,99,0.7)] focus:outline-none"
              placeholder="Chocolate Mousse Cake"
            />
          </div>

          {/* Info */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Info / Description
            </label>
            <textarea
              name="info"
              value={form.info}
              onChange={handleChange}
              rows="3"
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-[rgba(224,99,99,0.7)] focus:outline-none"
              placeholder="Delicious chocolate mousse layered with soft sponge..."
            />
          </div>

          {/* Egg / Eggless Option */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Egg Option
            </label>
            <div className="flex gap-4">
              {["Egg", "Eggless", "Both"].map((opt) => (
                <label
                  key={opt}
                  className={`px-4 py-2 rounded-lg border cursor-pointer transition ${
                    form.eggOption === opt
                      ? "bg-[rgba(239,62,62,0.9)] text-white border-transparent"
                      : "border-gray-300 hover:border-[rgba(224,99,99,0.7)]"
                  }`}
                >
                  <input
                    type="radio"
                    name="eggOption"
                    value={opt}
                    checked={form.eggOption === opt}
                    onChange={handleChange}
                    className="hidden"
                  />
                  {opt}
                </label>
              ))}
            </div>
          </div>

          {/* Weight Range (max 2 selections, toggle on/off) */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Weight Range (Select min and max)
            </label>
            <div className="flex flex-wrap gap-3">
              {[0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0].map((w) => {
                const value = `${w}kg`;
                const isSelected = form.weightRange.includes(value);
                return (
                  <div
                    key={value}
                    onClick={() => {
                      let updatedWeights = [...form.weightRange];
                      if (isSelected) {
                        // if already selected → remove (toggle off)
                        updatedWeights = updatedWeights.filter(
                          (x) => x !== value
                        );
                      } else {
                        // if not selected → add only if < 2 already selected
                        if (updatedWeights.length < 2) {
                          updatedWeights.push(value);
                        }
                      }
                      setForm({ ...form, weightRange: updatedWeights });
                    }}
                    className={`px-4 py-2 rounded-lg border cursor-pointer transition ${
                      isSelected
                        ? "bg-[rgba(239,62,62,0.9)] text-white border-transparent"
                        : "border-gray-300 hover:border-[rgba(224,99,99,0.7)]"
                    }`}
                  >
                    {value}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Price per 0.5kg */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Price per 0.5kg
            </label>
            <input
              type="number"
              name="pricePerHalfKg"
              value={form.pricePerHalfKg}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-[rgba(224,99,99,0.7)] focus:outline-none"
              placeholder="250"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">
              Product Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-2 cursor-pointer"
            />
            {preview && (
              <div className="mt-3">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-32 h-32 object-cover rounded-xl border shadow-md"
                />
              </div>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[rgba(239,62,62,0.9)] hover:bg-[rgba(224,99,99,1)] text-white font-semibold py-3 rounded-xl shadow-md transition"
          >
            ➕ Add Product
          </button>
        </form>

        {/* Popup */}
        {showPopup && (
          <div className="mt-6 bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded-xl shadow-md text-center">
            🎉 Product added successfully!
          </div>
        )}
      </div>
    </div>
  );
};

export default AddProduct;
