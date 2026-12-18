import { Zap, ShieldCheck, Smartphone } from 'lucide-react';
function Feature(){
    return(
        <section id="feature" className="py-20 px-6 bg-gray-50">
            <h2 className="text-4xl font-bold text-center text-gray-500 leading-relaxed">Amazing Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="bg-white p-8 rounded-2xl shadow-lg text-center border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                    <Zap size={40} className="text-purple-600 mx-auto mb-4" /><h3>Fast Performance</h3>
                    <p>Enjoy a smooth and fast app experience</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg text-center border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                   <ShieldCheck size={40} className="text-green-600 mx-auto mb-4" /> <h3>Secure & Safe</h3>
                    <p>Your data is protected with strong secruity</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg text-center border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                    <Smartphone size={40} className="text-blue-600 mx-auto mb-4" /><h3>Easy to use</h3>
                    <p>Simple design for a better user experience</p>
                </div>
            </div>
        </section>
    )
}
export default Feature;