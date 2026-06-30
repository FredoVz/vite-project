export default function Fonts() {
    return (
        <>
            <h1 className="text-3xl font-bold text-blue-500">
                Fonts
            </h1>
            <div className="space-y-5">
                <div className="p-3 bg-white shadow rounded-lg">
                    <h3 className="text-xs border-b">font-sans</h3>
                    <p className="font-sans">
                        The quick brown fox jumps over the lazy dog.
                    </p>
                </div>
                <div className="p-3 bg-white shadow rounded-lg">
                    <h3 className="text-xs border-b">font-serif</h3>
                    <p className="font-serif">
                        The quick brown fox jumps over the lazy dog.
                    </p>
                </div>
                <div className="p-3 bg-white shadow rounded-lg">
                    <h3 className="text-xs border-b">font-mono</h3>
                    <p className="font-mono">
                        The quick brown fox jumps over the lazy dog.
                    </p>
                </div>
            </div>
        </>
    );
};