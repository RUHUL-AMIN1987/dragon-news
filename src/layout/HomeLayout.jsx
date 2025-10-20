// import React from 'react';
// import { Outlet } from 'react-router';
// import Header from '../components/Header';
// import LatestNews from '../components/LatestNews';
// import NavBar from '../components/NavBar';
// import LeftAside from '../homeLayout/LeftAside';
// import RightAside from '../homeLayout/RightAside';

// const HomeLayout = () => {
//     return (
//         <div>
//             <header>
//                 <Header></Header>
//                 <section className='w-11/12 mx-auto py-5'>
//                     <LatestNews></LatestNews>
//                 </section>
//                 <nav className='w-11/12 mx-auto'>
//                     <NavBar></NavBar>
//                 </nav>
//             </header>
//             <main className='w-11/12 mx-auto grid grid-cols-12 gap-5'>
//                 <aside className='col-span-3'>
//                     <LeftAside></LeftAside>
//                 </aside>
//                 <main className='col-span-6'>
//                     <Outlet></Outlet>
//                 </main>
//                 <aside className='col-span-3'>
//                     <RightAside></RightAside>
//                 </aside>
//             </main>
//         </div>
//     );
// };

// export default HomeLayout;


import React from 'react';
import { Outlet } from 'react-router';
import Header from '../components/Header';
import LatestNews from '../components/LatestNews';
import NavBar from '../components/NavBar';
import LeftAside from '../homeLayout/LeftAside';
import RightAside from '../homeLayout/RightAside';

const HomeLayout = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header Section */}
            <header className="bg-white shadow-sm">
                <Header />
                {/* Latest News - Full width on mobile, constrained on desktop */}
                <section className=" w-11/12 mx-auto px-4 sm:px-6 lg:px-8 py-5">
                    <LatestNews />
                </section>
                {/* Navigation */}
                <nav className=" w-11/12 mx-auto px-4 sm:px-6 lg:px-8">
                    <NavBar />
                </nav>
            </header>

            {/* Main Content Area */}
            <main className=" w-11/12 mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                    {/* Left Sidebar - Hidden on mobile, visible on large screens */}
                    <aside className="hidden lg:col-span-2 lg:block sticky top-2 h-fit">
                        <LeftAside />
                    </aside>

                    {/* Main Content */}
                    <section className="lg:col-span-8 w-full">
                        <Outlet />
                    </section>

                    {/* Right Sidebar - Collapsible on smaller screens */}
                    <aside className="hidden xl:col-span-2 xl:block sticky top-2 h-fit">
                        <RightAside />
                    </aside>
                </div>

                {/* Mobile Sidebar Toggle (Optional - if you want to show sidebars on mobile) */}
                <div className="lg:hidden mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
                            <h3 className="font-semibold text-gray-900 mb-3 text-sm sm:text-base">Left Sidebar</h3>
                            <LeftAside />
                        </div>
                        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
                            <h3 className="font-semibold text-gray-900 mb-3 text-sm sm:text-base">Right Sidebar</h3>
                            <RightAside />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default HomeLayout;