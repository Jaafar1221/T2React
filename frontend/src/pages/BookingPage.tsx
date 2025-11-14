import React from 'react';
import BookingForm from '../components/organisms/BookingForm';
import LocalSeo from '../components/seo/LocalSeo';

const BookingPage: React.FC = () => {
  return (
    <>
      <LocalSeo
        title="Book an Appointment - Schedule Your Service"
        description="Book an appointment online for professional tradesman services"
        path="/book"
      />
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-secondary-900 mb-4">Book an Appointment</h1>
            <p className="text-xl text-secondary-600">
              Schedule your service online - it's quick and easy
            </p>
          </div>
          <BookingForm />
        </div>
      </div>
    </>
  );
};

export default BookingPage;
