import React, { use } from 'react';
import { NavLink } from 'react-router';

const categoriesPromise = fetch("/categories.json").then((res)=>
res.json());

const Categories = () => {
   const categories = use(categoriesPromise);
    return (
        <div>
            <h1 className='font-bold'>All Categories({categories.length})</h1>
            <div className='grid grid-cols-1 mt-5 gap-5'>
                {categories.map((category)=>(<NavLink key={category.id} 
                 className="btn
                 bg-white hover:bg-[#F3F3F3]" to={`/category/${category.id}`}>{category.name}
                </NavLink>))}
            </div>
        </div>
    );
};

export default Categories;