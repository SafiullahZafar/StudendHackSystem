import React from 'react'

export default function StudyCard({ title, word, img }) {
    return (
        <div className='min-w-[260px] relative bg-sky-300 rounded-[32px] p-4 
                        transition-transform duration-300 
                        hover:scale-110 hover:-translate-y-6 
                        hover:z-50'>
            {/* Heading */}
            <div className='text-center font-semibold text-lg mb-3'>
                {title}
            </div>

            {/* Body */}
            <div className='bg-black rounded-2xl p-5 flex flex-col items-center'>
                <p className='text-lg mb-4'>{word}</p>
                <img src={img} alt="" className='w-full text-sm border-b-2 outline-none py-2 rounded-lg' />
            </div>
        </div>
    );
}
