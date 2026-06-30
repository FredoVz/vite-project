import beachHouse from '../assets/beach-house.jpg';

export default function ResponsiveDesign() {
    return (
        <>
            <h1 className="text-3xl font-bold text-blue-500">
                Responsive Design
            </h1>
            <div className="py-6 px-4 sm:p-6 md:py-10 md:px-8">
                <div className="max-w-4xl mx-auto grid grid-cols-1 lg:max-w-5xl lg:gap-x-20 lg:grid-cols-2">
                    <div className="relative p-3 col-start-1 row-start-1 flex flex-col-reverse rounded-lg bg-gradient-to-t form-black/75 via-black/0 sm:bg-none">
                        <h1 className="mt-1 text-lg font-semibold text-white sm:text-gray-900 md:text-2xl dark:sm:text-white">Beach House in Collingwood</h1>
                        <p className="text-sm leading-4 font-medium text-white sm:text-gray-500 dark:sm:text-gray-400">Entire house</p>
                    </div>
                    <div className="grid gap-4 col-start-1 col-end-3 row-start-1 sm:grid-cols-4 lg:gap-6 lg:row-start-2 lg:row-end-6 lg-row-span-6">
                        <img src={beachHouse} alt="" className="w-full h-60 object-cover rounded-lg sm:h-52 sm:col-span-2lg:col-span-full"></img>
                        <img src={beachHouse} alt="" className="hidden w-full h-52 object-cover rounded-lg sm:block sm:col-span-2"></img>
                        <img src={beachHouse} alt="" className="hidden w-full h-52 object-cover rounded-lg md:block lg:row-start-2"></img>
                    </div>
                    <dl className="mt-4 text-xs font-medium flex items-center row-start-2 sm:mt-1 sm:row-start-3 md:mt-2.5 lg:row-start-2">
                        <dt className="sr-only">Reviews</dt>
                        <dd className="text-indigo flex items-center dark:text-indigo-400"></dd>
                    </dl>
                </div>
            </div>
        </>
    );
};