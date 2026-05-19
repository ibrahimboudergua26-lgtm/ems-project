'use client';

import { useState, useEffect } from 'react';

interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  jobTitle: string;
}

interface EmployeeListProps {
  onEdit: (employee: Employee) => void;
  refreshTrigger: number;
}

export default function EmployeeList({ onEdit, refreshTrigger }: EmployeeListProps) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmployees();
  }, [refreshTrigger]);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/employees');
      const data = await response.json();
      setEmployees(data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this employee?')) return;

    try {
      const response = await fetch(`/api/employees/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        fetchEmployees();
      }
    } catch (error) {
      console.error('Error deleting employee:', error);
    }
  };

  if (loading) return <div className="text-center p-4">Loading employees...</div>;

  return (
    <div className="overflow-x-auto bg-white shadow-md rounded-lg mt-6">
      <table className="min-w-full leading-normal">
        <thead>
          <tr className="bg-gray-100 border-b-2 border-gray-200">
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Name
            </th>
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Email
            </th>
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Department
            </th>
            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Job Title
            </th>
            <th className="px-5 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id} className="border-b border-gray-200 hover:bg-gray-50">
              <td className="px-5 py-5 text-sm">
                <p className="text-gray-900 whitespace-no-wrap">
                  {employee.firstName} {employee.lastName}
                </p>
              </td>
              <td className="px-5 py-5 text-sm">
                <p className="text-gray-900 whitespace-no-wrap">{employee.email}</p>
              </td>
              <td className="px-5 py-5 text-sm">
                <p className="text-gray-900 whitespace-no-wrap">{employee.department}</p>
              </td>
              <td className="px-5 py-5 text-sm">
                <p className="text-gray-900 whitespace-no-wrap">{employee.jobTitle}</p>
              </td>
              <td className="px-5 py-5 text-sm text-right">
                <button
                  onClick={() => onEdit(employee)}
                  className="text-blue-600 hover:text-blue-900 mr-4 font-semibold"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(employee.id)}
                  className="text-red-600 hover:text-red-900 font-semibold"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {employees.length === 0 && (
            <tr>
              <td colSpan={5} className="px-5 py-5 text-sm text-center text-gray-500">
                No employees found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
