function Feedback(){
    return(
        <section id="feedback" className="py-20 px-6 bg-gray-50"><h1 className="text-4xl font-bold text-center text-gray-800">What Our Customers Say</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"><div className="bg-white p-8 rounded-2xl shadow-lg text-center border border-gray-100"><h3 className="text-xl font-bold text-gray-800">Ali khan</h3>
        <h4 className="text-lg font-semibold text-purple-600 mt-3">Amazing App!</h4>
        <p className="text-gray-500 leading-relaxed mt-3">This app is very easy to use and makes my daily work easier.</p></div>
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center border border-gray-100"><h3 className="text-xl font-bold text-gray-800">Sara Ahmed</h3>
        <h4 className="text-lg font-semibold text-purple-600 mt-3">Excellent Experience!</h4>
        <p className="text-gray-500 leading-relaxed mt-3">I love this app. It is simple, fast and very helpful.</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center border border-gray-100"><h3 className="text-xl font-bold text-gray-800">Ahmed Raza</h3>
        <h4 className="text-lg font-semibold text-purple-600 mt-3">Highly Recommended!</h4>
        <p className="text-gray-500 leading-relaxed mt-3">A wonderful app with a clean design and amazing features.</p></div>
        </div></section>
    ) 
}
export default Feedback;