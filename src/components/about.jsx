function About(){
    return(
        <section  id="about" className="py-20 px-6 bg-white"><div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl mx-auto"><div><img className="w-64 md:w-80 h-auto object-contain" src="mo.png" alt="mobile" /></div>
        <div><h1 className="text-4xl font-bold text-center text-gray-800 mb-6">About Appli</h1>
        <p className="text-lg text-gray-600 leading-relaxed ">Appli makes your daily life easier with a simple and powerful mobile application.</p><button className="bg-purple-600 text-white px-8 py-3 rounded-full mt-6 font-bold hover:bg-purple-700 transition-all duration-300">Learn More</button></div>
        
         </div>
            
        </section>
    )
}
export default About;