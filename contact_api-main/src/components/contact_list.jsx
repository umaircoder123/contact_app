import React from "react";
import { MdDelete } from "react-icons/md";
import { FaPen } from "react-icons/fa";

const ContactList = ({ contacts, handleDelete, handleEdit, isEditMode }) => {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden overflow-x-auto max-w-full">
      <table className="w-full table-auto text-left text-sm min-w-[600px]">
        <thead className="bg-blue-100 text-gray-700 uppercase text-xs">
          <tr>
            <th className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm">
              Name
            </th>
            <th className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm">
              Email
            </th>
            <th className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm">
              Phone
            </th>
            <th className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm">
              Type
            </th>
            <th className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {contacts.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center py-4">
                No contacts found.
              </td>
            </tr>
          )}
          {contacts.map((contact) => (
            <tr key={contact._id} className="odd:bg-white even:bg-gray-50">
              <td className="px-6 py-4">{contact.name}</td>
              <td className="px-6 py-4">{contact.email}</td>
              <td className="px-6 py-4">{contact.phone}</td>
              <td className="px-6 py-4">{contact.type}</td>

              <td className="px-6 py-4">
                <div className="w-20 flex justify-center items-center gap-3 mt-2">
                  <button
                    onClick={() => handleDelete(contact)}
                    className="h-8 w-8 flex justify-center items-center cursor-pointer bg-red-100 text-red-500 rounded text-lg"
                    title="Delete contact"
                    type="button"
                  >
                    <MdDelete />
                  </button>
                  <button
                    onClick={() => handleEdit(contact)}
                    className="h-8 w-8 flex justify-center items-center cursor-pointer bg-green-100 text-green-500 rounded text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Edit contact"
                    type="button"
                  >
                    <FaPen />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ContactList;
