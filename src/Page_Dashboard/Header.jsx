// import React from 'react';

// function Header({setIsAdding}) {
//   return (
//     <header>
//         <h1>Employee Management System</h1>
//         <div style={{marginTop: '30px', marginBottom: '18px'}}>
//         <button onClick={() => setIsAdding(true)} 
//         className='round-button'>Add button</button>
//         </div>
//     </header>
//    );
// }

// export default Header;



import React from 'react';

function Header({ setIsAdding }) {
  return (
    <header className="bg-white shadow-md p-8 rounded-lg mb-6">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center">
        <h1 className="text-2xl font-bold text-gray-800">
          Employee Management System
        </h1>
        <button
          onClick={() => setIsAdding(true)}
          className="mt-4 md:mt-0 bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
        >
          Add Employee
        </button>
      </div>
    </header>
  );
}

export default Header;
