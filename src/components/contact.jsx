function Contact(){
    return(
        <section id="contact" className="py-20 px-6 bg-white"> 
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">Contact us</h1>
        <form className="max-w-xl mx-auto flex flex-col gap-5">
            <input className="w-full p-4 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500" type="text" placeholder="Your Name" required />
            <input className="w-full p-4 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500" type="email" placeholder="Your Email" required />
            <textarea className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500" placeholder="Your Message" rows="5" required></textarea>
            <button className="bg-purple-600 text-white py-4 rounded-xl font-bold hover:bg-purple-700 transition-all duration-300">Send Message</button>
            </form></section>
    )
}
export default Contact;
