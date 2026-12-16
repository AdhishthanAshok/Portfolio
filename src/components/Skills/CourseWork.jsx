const CourseWork = () => {
    return (
        <div className="w-full max-w-4xl px-4 md:px-8">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-left py-6 text-slate-900 dark:text-white">
                Core CS Coursework
            </h2>



            <div className="grid grid-cols-3 md:grid-cols-6 gap-10 md:gap-20 pb-10">

                {/* Data Structures & Algorithms */}
                <div className="relative group">
                    <img
                        className="h-auto w-16 rounded-lg hover:scale-110 bg-white p-1"
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVsLQitgJEJtY4Do00X8TNoUyQ5lPg3eh2xXyrPEVqwbWe7XwqI7zcByc&s=10"
                        alt="Data Structures & Algorithms"
                        data-tooltip-target="tooltip-coursework-1"
                    />
                    <div
                        id="tooltip-coursework-1"
                        role="tooltip"
                        className="tooltip-content"
                    >
                        Data Structures & Algorithms
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>

                {/* Database Management Systems */}
                <div className="relative group">
                    <img
                        className="h-auto w-16 rounded-lg hover:scale-110 "
                        src="http://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhYa9My90p3Q9A1QyePpnOwjkDF32u7soAavbj4Z8FSurBnT2eBysMsCCpKWZS0D9hshyk4ausmKpJASepoNDHWS7qkdNlvflRp2U7-FFfg1uQm9CHNHvV-k-OeN04VsQuyXnuHx_-EvNU/s320/DBMS1.png"
                        alt="Database Management Systems"
                        data-tooltip-target="tooltip-coursework-1"
                    />
                    <div
                        id="tooltip-coursework-1"
                        role="tooltip"
                        className="tooltip-content"
                    >
                        Database Management Systems
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>

                {/* Object Oriented Programming */}
                <div className="relative group">
                    <img
                        className="h-auto w-16 rounded-lg hover:scale-110"
                        src="https://static.vecteezy.com/system/resources/previews/026/330/873/non_2x/oop-icon-vector.jpg"
                        alt="Object Oriented Programming"
                        data-tooltip-target="tooltip-coursework-2"
                    />
                    <div
                        id="tooltip-coursework-2"
                        role="tooltip"
                        className="tooltip-content"
                    >
                        Object Oriented Programming
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>

                {/* Operating System */}
                <div className="relative group">
                    <img
                        className="h-auto w-16 rounded-lg hover:scale-110"
                        src="https://img.icons8.com/?size=100&id=QGeedI2KhNCQ&format=png&color=000000"
                        alt="Operating System"
                        data-tooltip-target="tooltip-coursework-3"
                    />
                    <div
                        id="tooltip-coursework-3"
                        role="tooltip"
                        className="tooltip-content"
                    >
                        Operating System
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>

                {/* Computer Networks */}
                <div className="relative group">
                    <img
                        className="h-auto w-16 rounded-lg hover:scale-110"
                        src="https://static.vecteezy.com/system/resources/previews/008/681/148/non_2x/computer-network-internet-technologies-icon-vector.jpg"
                        alt="Computer Networks"
                        data-tooltip-target="tooltip-coursework-4"
                    />
                    <div
                        id="tooltip-coursework-4"
                        role="tooltip"
                        className="tooltip-content"
                    >
                        Computer Networks
                        <div className="tooltip-arrow"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseWork;