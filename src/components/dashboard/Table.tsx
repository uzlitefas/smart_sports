// components/dashboard/Table.tsx
const users = [
  { name: "Ali", sport: "Futbol", status: "Active" },
  { name: "Vali", sport: "Boks", status: "Active" },
  { name: "Sardor", sport: "Kurash", status: "Inactive" },
];

const Table = () => {
  return (
    <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
      <h2 className="mb-4 text-white">Sportchilar</h2>

      <table className="w-full text-left text-gray-300">
        <thead>
          <tr>
            <th>Ism</th>
            <th>Sport</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u, i) => (
            <tr key={i} className="border-t border-slate-800">
              <td>{u.name}</td>
              <td>{u.sport}</td>
              <td>{u.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;