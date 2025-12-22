import React from 'react';

const ClientDidntPay404 = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 text-4xl opacity-10 animate-float">💸</div>
        <div className="absolute top-1/3 right-20 text-5xl opacity-10 animate-float-delay">💰</div>
        <div className="absolute bottom-1/4 left-1/4 text-3xl opacity-10 animate-float-slow">💵</div>
        <div className="absolute bottom-1/3 right-1/3 text-6xl opacity-10 animate-float">📄</div>
        <div className="absolute top-10 left-1/2 text-4xl opacity-10 animate-float-delay">🧾</div>
        <div className="absolute bottom-20 right-10 text-5xl opacity-10 animate-float-slow">💳</div>
      </div>

      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl p-8 md:p-12 relative z-10 animate-fade-in-up">
        {/* 404 Number */}
        <div className="flex justify-center space-x-4 md:space-x-8 mb-10">
          <span className="text-8xl md:text-9xl font-black text-red-500 animate-bounce-in">4</span>
          <span className="text-8xl md:text-9xl font-black text-yellow-500 animate-bounce-in-delay">0</span>
          <span className="text-8xl md:text-9xl font-black text-red-500 animate-bounce-in-delay-2">4</span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-6 animate-slide-up">
          <span className="bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
            Payment Not Found
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-10 animate-slide-up-delay">
          This page is temporarily unavailable due to 
          <span className="bg-red-50 text-red-600 font-bold px-2 py-1 mx-1 rounded-lg">unresolved financial arrangements</span>
          with the client.
        </p>

        {/* Message Card */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-yellow-500 rounded-xl p-6 mb-10 animate-slide-up-delay-2">
          <div className="flex items-start space-x-4">
            <div className="text-4xl text-yellow-500">💼</div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Why you're seeing this</h3>
              <p className="text-gray-700 mb-4">
                Our records indicate that the client responsible for this page has not fulfilled their financial obligations. 
                As a result, this functionality has been placed in a <span className="font-bold text-red-600">"Payment Pending"</span> state.
              </p>
              
              {/* Payment Status */}
              <div className="bg-white rounded-lg p-5 shadow-inner">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold text-gray-700">Payment Status:</span>
                  <span className="bg-red-100 text-red-700 font-bold px-4 py-1 rounded-full">UNPAID</span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-red-500 to-red-600 w-1/12 rounded-full"></div>
                </div>
                <div className="flex justify-between text-sm text-gray-500 mt-2">
                  <span>Invoice Sent</span>
                  <span>Payment Due</span>
                  <span>Site Live</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-6 mb-12 animate-slide-up-delay-3">
          <button 
            className="bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-3"
            onClick={() => alert("Thank you for your hypothetical payment! The site would now be restored.")}
          >
            <span className="text-2xl">💳</span>
            <span>Simulate Payment</span>
          </button>
          
          <button 
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-3"
            onClick={() => alert("Reminder email sent to client! (Hypothetically)")}
          >
            <span className="text-2xl">📧</span>
            <span>Send Reminder</span>
          </button>
          
          <button 
            className="bg-gradient-to-r from-gray-500 to-gray-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-3"
            onClick={() => window.history.back()}
          >
            <span className="text-2xl">↩️</span>
            <span>Go Back</span>
          </button>
        </div>

        {/* Tips Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200 animate-slide-up-delay-4">
          <h4 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <span className="text-3xl mr-3">💡</span>
            Freelancer's Wisdom
          </h4>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3">
              <div className="text-2xl text-green-500">✅</div>
              <div>
                <h5 className="font-bold text-gray-800">Always get a deposit</h5>
                <p className="text-gray-600 text-sm">50% upfront saves 100% of headaches</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="text-2xl text-green-500">✅</div>
              <div>
                <h5 className="font-bold text-gray-800">Clear contracts</h5>
                <p className="text-gray-600 text-sm">Define scope, timeline, and payment terms</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="text-2xl text-green-500">✅</div>
              <div>
                <h5 className="font-bold text-gray-800">Milestone payments</h5>
                <p className="text-gray-600 text-sm">Break projects into payable phases</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="text-2xl text-green-500">✅</div>
              <div>
                <h5 className="font-bold text-gray-800">Watermark previews</h5>
                <p className="text-gray-600 text-sm">Show work without giving it away</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 pt-6 border-t border-gray-200 text-center animate-slide-up-delay-5">
          <p className="text-gray-600 mb-3">
            <span className="font-mono bg-gray-800 text-white px-3 py-1 rounded-md">ERROR_CODE: CLIENT_INVOICE_UNPAID</span>
          </p>
          <p className="text-gray-500 italic">
            "You can't spell 'functionality' without 'fun'... or 'payment'."
          </p>
          <div className="mt-6 text-sm text-gray-400">
            This creative 404 page brought to you by unpaid invoices everywhere
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        @keyframes float-delay {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(-10deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }
        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-float-delay {
          animation: float-delay 10s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }
        .animate-bounce-in {
          animation: bounce-in 0.8s ease-out;
        }
        .animate-bounce-in-delay {
          animation: bounce-in 0.8s ease-out 0.2s both;
        }
        .animate-bounce-in-delay-2 {
          animation: bounce-in 0.8s ease-out 0.4s both;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.8s ease-out 0.3s both;
        }
        .animate-slide-up-delay {
          animation: slide-up 0.8s ease-out 0.5s both;
        }
        .animate-slide-up-delay-2 {
          animation: slide-up 0.8s ease-out 0.7s both;
        }
        .animate-slide-up-delay-3 {
          animation: slide-up 0.8s ease-out 0.9s both;
        }
        .animate-slide-up-delay-4 {
          animation: slide-up 0.8s ease-out 1.1s both;
        }
        .animate-slide-up-delay-5 {
          animation: slide-up 0.8s ease-out 1.3s both;
        }
      `}</style>
    </div>
  );
};

export default ClientDidntPay404;