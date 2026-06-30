export default function WidthSpace() {
    return (
        <>
            <h1 className="text-3xl font-bold text-blue-500">
                Width
            </h1>
            <div className="space-y-4">
                <div className="w-96 bg-white shadow rounded">
                    w-96
                </div>
                <div className="w-80 bg-white shadow rounded">
                    w-80
                </div>
                <div className="w-72 bg-white shadow rounded">
                    w-72
                </div>
                <div className="w-64 bg-white shadow rounded">
                    w-64
                </div>
                <div className="w-56 bg-white shadow rounded">
                    w-56
                </div>
            </div>
        </>
    );
};