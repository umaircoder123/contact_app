// import React, { useState, useEffect } from "react";
// import { nameUrl } from "./axios.js";
// import { MdDelete } from "react-icons/md";
// import { FaPen } from "react-icons/fa";
// import { ErrorBoundary } from "react-error-boundary";

// const Home = () => {
//   const [name, setName] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     type: "",
//   });

//   const [errors, setErrors] = useState({});

//   const [contacts, setContacts] = useState([]);
//   const [isEditMode, setIsEditMode] = useState(false);
//   const [editId, setEditId] = useState(null);

//   useEffect(() => {
//     fetchContacts();
//   }, []);

//   const fetchContacts = async () => {
//     try {
//       const response = await nameUrl.get("/");
//       if (response.data.success) {
//         setContacts(response.data.userContact || []);
//       } else {
//         alert(response.data.message);
//       }
//     } catch (error) {
//       console.error("Fetch contacts error:", error);
//     }
//   };

//   const validate = (fieldValues = name) => {
//     let temp = { ...errors };

//     if ("name" in fieldValues)
//       temp.name = fieldValues.name
//         ? fieldValues.name.length >= 3
//           ? ""
//           : "Name must be at least 3 characters."
//         : "Name is required.";

//     if ("email" in fieldValues) {
//       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//       if (!fieldValues.email) temp.email = "Email is required.";
//       else if (!emailRegex.test(fieldValues.email)) temp.email = "Email is not valid.";
//       else if (fieldValues.email.length < 18) temp.email = "Email must be at least 18 characters.";
//       else {
//         const emailExists = contacts.some(
//           (contact) =>
//             contact.email === fieldValues.email && contact._id !== editId
//         );
//         temp.email = emailExists ? "This email already exists." : "";
//       }
//     }

//     if ("phone" in fieldValues) {
//       const phoneRegex = /^\d{11,}$/;
//       if (!fieldValues.phone) temp.phone = "Phone is required.";
//       else if (!phoneRegex.test(fieldValues.phone))
//         temp.phone = "Phone must be numeric and at least 11 digits.";
//       else {
//         const phoneExists = contacts.some(
//           (contact) =>
//             contact.phone === fieldValues.phone && contact._id !== editId
//         );
//         temp.phone = phoneExists ? "This phone already exists." : "";
//       }
//     }

//     if ("type" in fieldValues)
//       temp.type = fieldValues.type ? "" : "Type is required.";

//     setErrors({
//       ...temp,
//     });

//     return Object.values(temp).every((x) => x === "");
//   };

//   const handleOnChange = (e) => {
//     const { name: fieldName, value } = e.target;
//     setName((prev) => ({ ...prev, [fieldName]: value }));

//     validate({ [fieldName]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (validate()) {

//       try {
//         if (isEditMode) {
//           const response = await nameUrl.put(`/${editId}`, name);
//           if (response.data.success) {
//             alert(response.data.message);
//             setIsEditMode(false);
//             setEditId(null);
//             setName({ name: "", email: "", phone: "", type: "" });
//             fetchContacts();
//             setErrors({});
//           } else {
//             alert(response.data.message);
//           }
//         } else {
//           const response = await nameUrl.post("/new", name);
//           if (response.data.success) {
//             alert(response.data.message);
//             setName({ name: "", email: "", phone: "", type: "" });
//             fetchContacts();
//             setErrors({});
//           } else {
//             alert(response.data.message);
//           }
//         }
//       } catch (error) {
//         console.log(error.response?.data || error.message);
//       }
//     } else {
//       alert("Please fix validation errors before submitting.");
//     }
//   };
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this contact?")) return;
//     try {
//       const response = await nameUrl.delete(`/${id}`);
//       if (response.data.success) {
//         alert(response.data.message);
//         setContacts((prev) => prev.filter((contact) => contact._id !== id));
//         fetchContacts();
//       } else {
//         alert(response.data.message);
//       }
//     } catch (error) {
//       console.error("Delete error:", error);
//     }
//   };

//   const handleEdit = (contact) => {
//     setIsEditMode(true);
//     setEditId(contact._id);
//     setName({
//       name: contact.name || "",
//       email: contact.email || "",
//       phone: contact.phone || "",
//       type: contact.type || "",   
//     });
//     setErrors({});
//   };

//   const handleCancelEdit = () => {
//     setIsEditMode(false);
//     setEditId(null);
//     setName({ name: "", email: "", phone: "", type: "" });
//     setErrors({});
//   };

//   return (
//     <div className="w-full px-8 py-10 min-h-screen bg-gray-50 text-gray-800">
//       <h2 className="text-3xl font-semibold mb-6 text-center">
//         {isEditMode ? "Edit Contact" : "User Registration"}
//       </h2>
//       <ErrorBoundary>
//         <form onSubmit={handleSubmit} noValidate>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//             {["name", "email", "phone", "type"].map((field) => (
//               <div key={field} className="flex flex-col">
//                 <label className="mb-1 font-medium capitalize">{field}</label>
//                 <input
//                   type={field === "phone" ? "tel" : "text"}
//                   placeholder={`Enter your ${field}`}
//                   name={field}
//                   value={name[field]}
//                   onChange={handleOnChange}
//                   className={`px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition ${
//                     errors[field] ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-blue-400"
//                   }`}
//                 />
//                 {errors[field] && (
//                   <span className="text-red-600 text-sm mt-1">{errors[field]}</span>
//                 )}
//               </div>
//             ))}
//           </div>

//           <div className="flex justify-end mb-12 gap-4">
//             {isEditMode && (
//               <button
//                 type="button"
//                 onClick={handleCancelEdit}
//                 className="bg-gray-400 text-white font-semibold px-6 py-2 rounded-lg shadow-md"
//               >
//                 Cancel
//               </button>
//             )}
//             <button
//               className={`transition text-white font-semibold px-6 py-2 rounded-lg shadow-md ${
//                 isEditMode ? "bg-green-600" : "bg-red-600"
//               }`}
//               type="submit"
//             >
//               {isEditMode ? "Update" : "Submit"}
//             </button>
//           </div>
//         </form>
//       </ErrorBoundary>

//       <div className="bg-white shadow-md rounded-lg overflow-hidden">
//         <table className="w-full table-auto text-left text-sm">
//           <thead className="bg-blue-100 text-gray-700 uppercase text-xs">
//             <tr>
//               <th className="px-6 py-4">Name</th>
//               <th className="px-6 py-4">Email</th>
//               <th className="px-6 py-4">Phone</th>
//               <th className="px-6 py-4">Type</th>
//               <th className="px-6 py-4">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {contacts.length === 0 && (
//               <tr>
//                 <td colSpan="5" className="text-center py-4">
//                   No contacts found.
//                 </td>
//               </tr>
//             )}
//             {contacts.map((contact) => (
//               <tr key={contact._id} className="odd:bg-white even:bg-gray-50">
//                 <td className="px-6 py-4">{contact.name}</td>
//                 <td className="px-6 py-4">{contact.email}</td>
//                 <td className="px-6 py-4">{contact.phone}</td>
//                 <td className="px-6 py-4">{contact.type}</td>
//                 <td className="px-6 py-4">
//                   <div className="w-20 flex justify-center items-center gap-3 mt-2">
//                     <button
//                       onClick={() => handleDelete(contact._id)}
//                       className="h-8 w-8 flex justify-center items-center cursor-pointer bg-red-100 text-red-500 rounded text-lg"
//                       title="Delete contact"
//                       type="button"
//                     >
//                       <MdDelete />
//                     </button>
//                     <button
//                       onClick={() => handleEdit(contact)}
//                       className="h-8 w-8 flex justify-center items-center cursor-pointer bg-green-100 text-green-500 rounded text-lg"
//                       title="Edit contact"
//                       type="button"
//                     >
//                       <FaPen />
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Home;
