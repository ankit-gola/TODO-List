// import React,{useState} from 'react';

// function Edit(employees, selectedEmployee, setEmployees, setIsEditing) {

//     const id = selectedEmployee.id;

//     const [firstName, setFirstName] = useState(selectedEmployee.firstName);
//     const [lastName, setLastName] = useState(selectedEmployee.lastName);
//     const [email, setEmail] = useState(selectedEmployee.email);
//     const [salary, setSalary] = useState(selectedEmployee.salary);
//     const [date, setDate] = useState(selectedEmployee.date);

//     const handleUpdate = e => {
//         e.preventDefault();

//         if (!firstName || !lastName || !email || !salary || !date) {
//               return Swal.fire({
//         icon: 'error',
//         title: 'Error!',
//         text: 'All fields are required.',
//         showConfirmButton: true, 
//        });
//         }

//         const employee = {
//             id,
//             firstName,  
//             lastName,
//             email,
//             salary,
//             date
//         };

//         for (let i = 0; i < employees.length; i++) {
//             if (employees[i].id === id) {
//                 employees[i] = employee;
//                 break;
//             }
//         }
//         setEmployees(employees);
//         setIsEditing(false);

//             Swal.fire({
//         icon: 'success',
//         title: 'Updated!',
//         text: `${employee.firstName} ${employee.lastName}'s data has been Updated.`,
//         showConfirmButton: false,
//         timer: 1500
//          });
//     };

//   return   (
//         <div className="small-container">
//             <form onSubmit={handleUpdate}>
//                 <h1>Edit Employee</h1>
//                 <label htmlFor="firstName">First Name</label>
//                 <input
//                     id="firstName"
//                     type="text"
//                     name="firstName"
//                     value={firstName}
//                     onChange={e => setFirstName(e.target.value)}
//                 />
//                 <label htmlFor="lastName">Last Name</label>
//                 <input
//                     id="lastName"
//                     type="text"
//                     name="lastName"
//                     value={lastName}
//                     onChange={e => setLastName(e.target.value)}
//                 />
//                 <label htmlFor="email">Email</label>
//                 <input
//                     id="email"
//                     type="email"
//                     name="email"
//                     value={email}
//                     onChange={e => setEmail(e.target.value)}
//                 />
//                 <label htmlFor="salary">Salary ($)</label>
//                 <input
//                     id="salary"
//                     type="number"
//                     name="salary"
//                     value={salary}
//                     onChange={e => setSalary(e.target.value)}
//                 />
//                 <label htmlFor="date">Date</label>
//                 <input
//                     id="date"
//                     type="date"
//                     name="date"
//                     value={date}
//                     onChange={e => setDate(e.target.value)}
//                 />
//                 <div style={{ marginTop: '30px' }}>
//                     <input type="submit" value="Update" />
//                     <input
//                         style={{ marginLeft: '12px' }}
//                         className="muted-button"
//                         type="button"
//                         value="Cancel"
//                         onClick={() => setIsEditing(false)}
//                     />
//                 </div>
//             </form>
//         </div>
//     );
// }
// export default Edit;





import React, { useState } from 'react';
import Swal from 'sweetalert2';

function Edit({ employees, selectedEmployee, setEmployees, setIsEditing }) {
  const id = selectedEmployee.id;

  const [firstName, setFirstName] = useState(selectedEmployee.firstName);
  const [lastName, setLastName] = useState(selectedEmployee.lastName);
  const [email, setEmail] = useState(selectedEmployee.email);
  const [salary, setSalary] = useState(selectedEmployee.salary);
  const [date, setDate] = useState(selectedEmployee.date);

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!firstName || !lastName || !email || !salary || !date) {
      return Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'All fields are required.',
        showConfirmButton: true,
      });
    }

    const employee = { id, firstName, lastName, email, salary, date };

    for (let i = 0; i < employees.length; i++) {
      if (employees[i].id === id) {
        employees.splice(i, 1, employee);
        break;
      }
    }

    setEmployees(employees);
    setIsEditing(false);

    Swal.fire({
      icon: 'success',
      title: 'Updated!',
      text: `${employee.firstName} ${employee.lastName}'s data has been updated.`,
      showConfirmButton: false,
      timer: 1500,
    });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white w-full max-w-md p-6 rounded-md shadow-md">
        <h1 className="text-2xl font-semibold mb-6">Edit Employee</h1>

        <form onSubmit={handleUpdate} className="space-y-4">
          {/* First Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">First Name</label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Last Name</label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Salary */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Salary ($)</label>
            <input
              type="number"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
            >
              Update
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Edit;
