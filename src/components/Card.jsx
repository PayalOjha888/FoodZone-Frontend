import React from 'react'
import { Link } from 'react-router-dom'

const Card = (props) => {
    return (
        // Responsive width: mobile pe full, tablet pe half, laptop pe 1/5
        <div className='bg-white rounded-2xl flex flex-col w-full sm:w-[45%] lg:w-[18%] shadow-lg overflow-hidden transition-transform hover:scale-[1.02]'>
            <div className='h-48 lg:h-56 p-3'>
                    {(() => {
                        const url = props.data?.imageUrl;
                        const isBackendImage = typeof url === 'string' && (
                            url.startsWith('/') || url.includes('localhost:8080') || url.startsWith('http://localhost') || url.startsWith('https://localhost')
                        );
                        if (isBackendImage) {
                            const src = url.startsWith('/') ? `http://localhost:8080${url}` : url;
                            return (
                                <img
                                    src={src}
                                    alt={props.data.name}
                                    className='object-cover h-full w-full rounded-2xl'
                                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                />
                            );
                        }
                        return (
                            <div className='h-full w-full rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400'>
                                <span className='font-semibold'>No image</span>
                            </div>
                        );
                    })()}
                </div>
            
            {/* flex-grow helps push the button down */}
            <div className='flex flex-col grow p-4 pt-0 justify-between items-start'>
                <div>
                    <h1 className='text-lg font-bold line-clamp-1'>{props.data.name}</h1>
                    <p className='text-gray-600 font-semibold text-sm line-clamp-2'>{props.data.address}</p>
                </div>
                
                <Link to={`/restaurant/${props.data.id}`} className='rounded-full bg-orange-500 px-5 py-2 mt-4 font-semibold active:scale-95 hover:bg-orange-600 transition-colors w-fit'>
                    Explore menu
                </Link>
            </div>
        </div>
    )
}

export default Card