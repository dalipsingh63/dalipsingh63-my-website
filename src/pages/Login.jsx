export function Login() {
  return (
    <div className="p-6 max-w-md mx-auto bg-gray-100 rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold text-center">Login</h2>

      <input
        type="text"
        placeholder="Username"
        className="border p-3 mt-4 w-full rounded"
      />
      <input
        type="password"
        placeholder="Password"
        className="border p-3 mt-3 w-full rounded"
      />

      <button className="bg-blue-600 text-white w-full py-3 mt-4 rounded-lg hover:bg-blue-700">
        Login
      </button>
    </div>
  );
}
