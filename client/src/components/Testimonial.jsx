import React from 'react'
import Title from './Title'
import { assets } from '../assets/assets'

const Testimonial = () => {

    const testimonials = [
        {
            id: 1,
            name: "Eman Tsegaye",
            address: "Barcelona, Spain",
            image: assets.testimonial_image_1,
            testimonial: "Exceptional service and attention to detail. Everything was handled professionally and efficiently from start to finish. Highly recommended!"
        },
        {
            id: 1,
            name: "Asefu Molla",
            address: "Barcelona, Spain",
            image: assets.testimonial_image_2,
            testimonial: "Exceptional service and attention to detail. Everything was handled professionally and efficiently from start to finish. Highly recommended!"
        },
        {
            id: 1,
            name: "Yohadan Biruk",
            address: "Barcelona, Spain",
            image: assets.testimonial_image_3,
            testimonial: "Exceptional service and attention to detail. Everything was handled professionally and efficiently from start to finish. Highly recommended!"
        },
    ];

  return (
  <div className="mt-16 pb-2 pt-4 px-6 md:px-12 lg:px-20 xl:px-32 max-w-screen-xl mx-auto">
    <Title title="What Our Customers Say" 
      subTitle="Real experiences from our valued customers" />

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
      {testimonials.map((testimonial,index) => (
        <div key={index} className="bg-white p-4 rounded-xl shadow-lg hover:-translate-y-1 transition-all duration-500">
          <div className="flex items-center gap-3">
            <img className="w-12 h-12 rounded-full" src={testimonial.image} alt={testimonial.name} />
            <div>
              <p className="text-xl">{testimonial.name}</p>
              <p className="text-gray-500">{testimonial.location}</p>
            </div>
          </div>
          <div className="flex items-center gap-1 mt-4">
            {Array(5).fill(0).map((_, index) => (
              <img key={index} src={assets.star_icon} alt="star-icon"/>
            ))}
          </div>
          <p className="text-gray-500 max-w-90 mt-4 font-light">"{testimonial.testimonial}"</p>
        </div>
      ))}
    </div>
  </div>

)
    
}

export default Testimonial
