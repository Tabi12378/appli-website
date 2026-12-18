function Footer(){
    return(
        <footer className="bg-gray-900 text-white py-12 px-6 "><div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
            <h1 className="text-3xl font-bold">Appli</h1>
            <p className="text-gray-400 mt-3">Your life, made easier with Appli.</p></div>
            <div className="mt-8 md:text-center">
                <h2 className="text-xl font-bold mb-4">Quick links</h2>
                <ul className="space-y-2">
                    <li><a className="text-gray-400 hover:text-white transition" href="#">Home</a></li>
                    <li><a className="text-gray-400 hover:text-white transition" href="#">Feature</a></li>
                    <li><a className="text-gray-400 hover:text-white transition" href="#">About</a></li>
                    <li><a className="text-gray-400 hover:text-white transition" href="#">Contact</a></li>
                    <li><a className="text-gray-400 hover:text-white transition" href="#">Feedback</a></li>
                </ul>
            </div>
            <div className="mt-8"><h2 className="text-xl font-bold mb-4">Follow Us</h2>
            <ul className="flex gap-6 ">
                <li><a className="text-gray-400 hover:text-white transition" href="">Facebook</a></li>
                <li><a className="text-gray-400 hover:text-white transition" href="">Instagram</a></li>
                <li><a className="text-gray-400 hover:text-white transition" href="">Youtube</a></li></ul></div>
                </div>
                <div><p className="text-center text-gray-500 mt-12 pt-6 border-t border-gray-700">© 2026 Appli. All Rights Reserved.</p></div>
        </footer>
    )
}
export default Footer;