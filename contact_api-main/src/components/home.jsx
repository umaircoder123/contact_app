import React, { useState, useEffect } from "react";
import { nameUrl } from "../api/axios.js";
import { ErrorBoundary } from "react-error-boundary";
import ContactForm from "./contact_form.jsx";
import ContactList from "./contact_list.jsx";
import Navbar from "./Navbar.jsx";

const Home = () => {
  const [name, setName] = useState({
    name: "",
    email: "",
    phone: "",
    type: "",
  });

  const [errors, setErrors] = useState({});
  const [contacts, setContacts] = useState([]);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [originalContact, setOriginalContact] = useState(null);
  const [subDisabled, setSubDisabled] = useState(true);
  const [modal, setModal] = useState(false);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await nameUrl.get("");
      if (response.data.success) {
        setContacts(response.data.userContact || []);
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("Fetch contacts error:", error);
    }
  };

  const validate = (fieldValues = name) => {
    let temp = { ...errors };

    if ("name" in fieldValues)
      temp.name = fieldValues.name
        ? fieldValues.name.length >= 3
          ? ""
          : "Name must be at least 3 characters."
        : "Name is required.";

    if ("email" in fieldValues) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!fieldValues.email) temp.email = "Email is required.";
      else if (!emailRegex.test(fieldValues.email))
        temp.email = "Email is not valid.";
      else if (fieldValues.email.length < 18)
        temp.email = "Email must be at least 18 characters.";
      else {
        const emailExists = contacts.some(
          (contact) =>
            contact.email === fieldValues.email && contact._id !== editId
        );
        temp.email = emailExists ? "This email already exists." : "";
      }
    }

    if ("phone" in fieldValues) {
      const phoneRegex = /^\d{11,}$/;
      if (!fieldValues.phone) temp.phone = "Phone is required.";
      else if (!phoneRegex.test(fieldValues.phone))
        temp.phone = "Phone must be numeric and at least 11 digits.";
      else {
        const phoneExists = contacts.some(
          (contact) =>
            contact.phone === fieldValues.phone && contact._id !== editId
        );
        temp.phone = phoneExists ? "This phone already exists." : "";
      }
    }

    if ("type" in fieldValues)
      temp.type = fieldValues.type ? "" : "Type is required.";

    setErrors({
      ...temp,
    });

    return Object.values(temp).every((x) => x === "");
  };

  const handleOnChange = (e) => {
    const { name: fieldName, value } = e.target;
    setName((prev) => ({ ...prev, [fieldName]: value }));
    setSubDisabled(false);
    validate({ [fieldName]: value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validate()) {
      try {
        if (isEditMode) {
          let updateData = {};
          for (const key in name) {
            if (name[key] !== (originalContact ? originalContact[key] : "")) {
              updateData[key] = name[key];
            }
          }
          if (Object.keys(updateData).length === 0) {
            alert("No changes detected. Contact was not updated.");
            return;
          }
          const response = await nameUrl.put(`/${editId}`, updateData);
          if (response.data.success) {
            alert(response.data.message);
            setIsEditMode(false);
            setEditId(null);
            setOriginalContact(null);
            setName({ name: "", email: "", phone: "", type: "" });
            fetchContacts();
            setErrors({});
          } else {
            alert(response.data.message);
          }
        } else {
          const response = await nameUrl.post("/new", name);
          if (response.data.success) {
            alert(response.data.message);
            setName({ name: "", email: "", phone: "", type: "" });
            fetchContacts();
            setErrors({});
          } else {
            alert(response.data.message);
          }
        }
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    } else {
      alert("Please fix validation errors before submitting.");
    }
  };

  const handleDelete = async (item) => {
    if (
      !window.confirm(
        `Are you sure you want to delete this contac?\n ${item.email}`
      )
    )
      return;

    try {
      const response = await nameUrl.delete(`/${item._id}`);
      if (response.data.success) {
        alert(response.data.message);
        setContacts((prev) =>
          prev.filter((contact) => contact._id !== item._id)
        );
        fetchContacts();
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const handleEdit = (contact) => {
    setSubDisabled(true);
    setIsEditMode(true);
    setEditId(contact._id);
    setName({
      name: contact.name || "",
      email: contact.email || "",
      phone: contact.phone || "",
      type: contact.type || "",
    });
    setOriginalContact({
      name: contact.name || "",
      email: contact.email || "",
      phone: contact.phone || "",
      type: contact.type || "",
    });
    setErrors({});
  };
  const handleCancelEdit = () => {
    setIsEditMode(false);
    setEditId(null);
    setOriginalContact(null);
    setName({ name: "", email: "", phone: "", type: "" });
    setErrors({});
  };

  return (
    <>
      <Navbar />
      <div className="w-full px-8 py-10 min-h-screen bg-gray-50 text-gray-800">
        <h2 className="text-3xl font-semibold mb-6 text-center">
          {isEditMode ? "Edit Contact" : "User Registration"}
        </h2>
        <ErrorBoundary>
          <ContactForm
            name={name}
            errors={errors}
            isEditMode={isEditMode}
            handleOnChange={handleOnChange}
            handleSubmit={handleSubmit}
            handleCancelEdit={handleCancelEdit}
            subDisabled={subDisabled}
            setSubDisabled={setSubDisabled}
          />
        </ErrorBoundary>

        <ContactList
          contacts={contacts}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        />
      </div>
    </>
  );
};

export default Home;
