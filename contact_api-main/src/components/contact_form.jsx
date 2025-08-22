import React, { useState } from "react";

const ContactForm = ({
  name,
  errors,
  isEditMode,
  handleOnChange,
  handleSubmit,
  handleCancelEdit,
  subDisabled,
  setSubDisabled,
}) => {
  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {["name", "email", "phone", "type"].map((field) => (
          <div key={field} className="flex flex-col">
            <label className="mb-1 font-medium capitalize">{field}</label>
            <input
              type={field === "phone" ? "tel" : "text"}
              placeholder={`Enter your ${field}`}
              name={field}
              value={name[field]}
              onChange={handleOnChange}
              className={`px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition ${
                errors[field]
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-blue-400"
              }`}
            />
            {errors[field] && (
              <span className="text-red-600 text-sm mt-1">{errors[field]}</span>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-end mb-12 gap-4">
        {isEditMode && (
          <button
            type="button"
            onClick={handleCancelEdit}
            className="bg-gray-400 text-white font-semibold px-6 py-2 rounded-lg shadow-md"
          >
            Cancel
          </button>
        )}
        <button
          className={`transition text-white font-semibold px-6 py-2 rounded-lg shadow-md ${
            isEditMode ? "bg-green-600" : "bg-red-600"
          }`}
          type="submit"
          disabled={subDisabled}
        >
          {isEditMode ? "Update" : "Submit"}
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
