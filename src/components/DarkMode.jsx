import beachHouse from '../assets/beach-house.jpg';

export default function DarkMode() {
    return (
        <>
            <h1 className="text-3xl font-bold text-blue-500">
                Dark Mode
            </h1>
            <div className="bg-white border-gray-100 dark:bg-gray-800 dark:border-gray-700 p-4">
                <div className="flex items-center space-x-4">
                    <img src={beachHouse} alt="" width="88" height="88"></img>
                    <div className="min-w-0 flex-auto space-y-1 font-semibold">
                        <p className="text-cyan-500 dark:text-cyan-400 text-sm leading-6">
                            <abbr title="Episode">Ep.</abbr> 128
                        </p>
                        <h2 className="text-gray-500 dark:text-gray-400 text-sm leading-6">
                            Scalling CSS Heroku with Utility Classes
                        </h2>
                        <p className="text-gray-900 dark:text-gray-50 text-lg">
                            Full Stack Radio
                        </p>
                    </div>
                </div>
                <div className="space-y-2">
                    <div className="relative">
                        <div className="bg-gray-100 dark:text-gray-400 text-sm">
                            <div className="bg-cyan-500 dark:bg-cyan-400 w-1/2 h-2">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};