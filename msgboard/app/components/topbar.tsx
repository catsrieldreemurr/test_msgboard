export default function Navbar(){
    return(
        <nav>
            <div className="bg-slate-900 flex p-2 justify-between items-center">
                <h1 className="text-white font-bold text-2xl hidden sm:flex">Fern's Messageboard</h1>
                <h1 className="text-white font-bold text-2xl flex sm:hidden">Msgboard</h1>

                <div className="flex gap-10">
                    <button className="sm:text-xl text-white p-1 hover:bg-slate-700 rounded-sm">Register</button>
                    <button className="sm:text-xl text-white p-1 hover:bg-slate-700 rounded-sm">Log in</button>
                </div>
            </div>
        </nav>
    )
}