/* eslint-disable @typescript-eslint/no-explicit-any */
import Loader from "./pages/Loader";

function App() {
  const loaderItems = [
    { label: "Normal Loader", type: undefined },
    { label: "Loader 2", type: "spinner3" },
    { label: "Dotted Loader", type: "dots" },
    { label: "Bar Loader", type: "bars" },
    { label: "Ripple Loader", type: "ripple", size: 60 },
  ];

  return (
    <div className="my-10 px-10 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {loaderItems.map((loader, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center border rounded-lg p-6 shadow-sm"
          >
            <p className="mb-4 font-medium text-center">{loader.label}</p>
            <Loader
              type={loader.type as any}
              size={loader.size ?? 40}
              color="green"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
