// import React from 'react';

// function List({employees, handleEdit, handleDelete}) {
//      const formatter = new Intl.NumberFormat('en-US', {
//         style: 'currency',
//         currency: 'USD',
//         minimumFractionDigits: null
//     });

//   return (
//     <div className='contain-table'>
//         <table className='striped-table'>
//   <thead>
//     <tr>
//       <th>No.</th>
//       <th>First name</th>
//       <th>Last name</th>
//       <th>Email</th>
//       <th>Salary</th>
//       <th>Date</th>
//       <th colSpan={2} className='text-center'>
//         Actions</th>
//     </tr>
//   </thead>
  
//   <tbody>
//      {employees.length > 0 ? (
//                         employees.map((employee, i) => (
//                             <tr key={employee.id}>
//                                 <td>{i + 1}</td>
//                                 <td>{employee.firstName}</td>
//                                 <td>{employee.lastName}</td>
//                                 <td>{employee.email}</td>
//                                 <td>{formatter.format(employee.salary)}</td>
//                                 <td>{employee.date} </td>
//                                 <td className="text-right">
//                                     <button
//                                         onClick={() => handleEdit(employee.id)}
//                                         className="button muted-button"
//                                     >
//                                         Edit
//                                     </button>
//                                 </td>
//                                 <td className="text-left">
//                                     <button
//                                         onClick={() => handleDelete(employee.id)}
//                                         className="button muted-button"
//                                     >
//                                         Delete
//                                     </button>
//                                 </td>
//                             </tr>
//                         ))
//                     ) : (
//                         <tr>
//                             <td colSpan={7}>No Employees</td>
//                         </tr>
//                     )}
//   </tbody>
// </table>
//     </div>
//   );
// }

// export default List;





import React from 'react';

function List({ employees, handleEdit, handleDelete }) {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });

  return (
    <div className="overflow-x-auto p-6 bg-gray-100 min-h-screen">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
        <table className="min-w-full text-sm text-left border border-gray-200">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-6 py-3">No.</th>
              <th className="px-6 py-3">First name</th>
              <th className="px-6 py-3">Last name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Salary</th>
              <th className="px-6 py-3">Date</th>
              <th colSpan={2} className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.length > 0 ? (
              employees.map((employee, i) => (
                <tr
                  key={employee.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="px-6 py-3">{i + 1}</td>
                  <td className="px-6 py-3">{employee.firstName}</td>
                  <td className="px-6 py-3">{employee.lastName}</td>
                  <td className="px-6 py-3">{employee.email}</td>
                  <td className="px-6 py-3">{formatter.format(employee.salary)}</td>
                  <td className="px-6 py-3">{employee.date}</td>
                  <td className="px-6 py-3 text-right">
                    <button
                      onClick={() => handleEdit(employee.id)}
                      className="bg-yellow-400 text-black px-4 py-1 rounded-lg hover:bg-yellow-500 transition"
                    >
                      Edit
                    </button>
                  </td>
                  <td className="px-6 py-3 text-left">
                    <button
                      onClick={() => handleDelete(employee.id)}
                      className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="text-center py-6 text-gray-500">
                  No Employees
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default List;
