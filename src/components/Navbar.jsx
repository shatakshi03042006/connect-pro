function Navbar() {
  return (
    <>
      <nav className="border-b border-gray-300 sticky top-0 z-50 bg-white">
        <div className="max-w-[85%] mx-auto bg-white h-16 flex items-center justify-between px-6">

          <div className=" flex pt-1 items-center gap-12">

            <div className="flex items-center gap-3">

              <div className="flex justify-center items-center h-9 w-9 bg-blue-600 rounded-2xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white h-5 w-5"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>
              </div>

              <h4 className="text-xl font-bold">ConnectPro</h4>

            </div>
            <div className="relative">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className=" left-2 text-gray-600 absolute lucide lucide-search pointer-events-none absolute  top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>

              <input type="text" placeholder=" Search people, posts, companies..." className="w-[600px] h-10 pl-8 rounded-full bg-gray-100 outline-none border border-gray-300 border focus:bg-white focus:border border-blue-500" />
            </div>
          </div>

          <div className="flex items-center gap-5">

            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-gray-500 cursor-pointer"><path d="M10.268 21a2 2 0 0 0 3.464 0"></path><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path></svg>

            <img src="https://i.pravatar.cc/160?img=12" alt="profile" className="h-9 w-9 rounded-full cursor-pointer" />

          </div>
        </div>

      </nav>
    </>
  );
}

export default Navbar;