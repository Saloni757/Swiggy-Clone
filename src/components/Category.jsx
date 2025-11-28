import React, { useState, useEffect, useRef } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function Category() {
  const [categories, setCategory] = useState([]);
  const scrollRef = useRef(null);
  const [imageErrors, setImageErrors] = useState({});

  const fetchCategory = async () => {
    try {
      const response = await fetch("http://localhost:5001/categories");
      if (!response.ok) {
        console.error("API Error:", response.status);
        return;
      }
      const data = await response.json();
      setCategory(data);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };

  useEffect(() => {
    fetchCategory();
  }, []);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  const handleImageError = (index) => {
    setImageErrors(prev => ({ ...prev, [index]: true }));
  };

  return (
    <div className='max-w-[1200px] mx-auto'>
      <div className='flex my-5 items-center justify-between'>
        <div className='text-[25px] font-bold'>What's on your mind?</div>
        <div className='flex gap-2'>
          <div
            onClick={() => scroll("left")}
            className='flex cursor-pointer w-[30px] h-[30px] justify-center bg-[#e2e2e7] items-center rounded-full hover:bg-[#d0d0d5]'
          >
            <FaArrowLeft />
          </div>
          <div
            onClick={() => scroll("right")}
            className='flex cursor-pointer w-[30px] h-[30px] justify-center bg-[#e2e2e7] items-center rounded-full hover:bg-[#d0d0d5]'
          >
            <FaArrowRight />
          </div>
        </div>
      </div>
      <div
        ref={scrollRef}
        className='flex overflow-x-auto gap-4 pb-4 scroll-smooth'
        style={{ scrollBehavior: 'smooth' }}
      >
        {categories.length > 0 ? (
          categories.map((cat, index) => (
            <div
              key={index}
              className='shrink-0 cursor-pointer hover:scale-110 transition-transform duration-200'
            >
              {!imageErrors[index] ? (
                <img
                  src={`http://localhost:5001/images/images/${cat.image}`}
                  alt={cat.path}
                  className='w-[150px] h-[150px] rounded-full object-cover'
                  onError={() => handleImageError(index)}
                />
              ) : (
                <div className='w-[150px] h-[150px] rounded-full bg-gray-300 flex items-center justify-center'>
                  <span className='text-xs text-gray-600 text-center'>Image not found</span>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className='text-gray-500'>Loading categories...</div>
        )}
      </div>
    </div>
  );
}
