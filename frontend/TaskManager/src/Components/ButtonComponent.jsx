export default function ButtonComponent({ name, type = "button", submit=false }) {
  return (
    <div className="my-3 text-center">
      <button type={type} disabled={submit} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        {name}
      </button>
    </div>
  );
}
