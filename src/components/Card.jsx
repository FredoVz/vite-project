import heroImage from "../assets/hero.png";

export default function Card() {
    return (
        <>
            <h1 className="text-3xl font-bold text-blue-500">
                Button
            </h1>
            <div className="bg-white rounded border border-solid border-gray-400 max-w-sm overflow-hidden shadow-lg">
                <img className="w-full" src={heroImage} alt="" />
                <div className="p-4">
                    <h2 className="font-bold text-xl">Adam Wathan</h2>
                    <p className="text-gray-700 text-base">
                        Adam is a rad dude who likes TDD
                        ...
                    </p>
                </div>
            </div>
        </>
    );
};