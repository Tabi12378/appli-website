function Hero(){
    return(
        <section id="home" className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 min-h-screen">
             <div className="flex flex-col md:flex-row items-center justify-between min-h-screen px-6 md:px-16 gap-10">
                <div className="w-full md:w-1/2">
             <h1 className="text-5xl font-bold  text-white ">Build Your Amazing App With Appli</h1>
             <p className="text-lg text-white mt-5 max-w-xl ">Discover an amazing app experience with Appli. Make your life easier and smarter.</p>
             <button className="bg-white text-purple-600 px-8 py-3 rounded-full mt-6 font-bold hover:bg-purple-100 ">Download Now</button>
            </div>
            <div className="w-full md:w-1/2 flex justify-center">
                <img className="w-64 md:w-80 h-auto object-contain" src={`${import.meta.env.BASE_URL}mobile.png`} alt="mobile"/></div>
            </div>
        </section>
        )
}
export default Hero;