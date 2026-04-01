import logo from "./assets/inkbot_512x512px.png";
import splash from "./assets/splash.jpeg";
import manual from "./assets/InkBotUserManual.pdf";
import img1 from "./assets/one.png";
import img2 from "./assets/two.png";
import img3 from "./assets/three.png";
import img4 from "./assets/four.png";
import img5 from "./assets/five.png";
import img6 from "./assets/six.png";
import img7 from "./assets/seven.png";
import img8 from "./assets/eight.png";
import img9 from "./assets/nine.png";
import img10 from "./assets/ten.jpg";
import img11 from "./assets/eleven.webp";
import img12 from "./assets/twelve.webp";
import "./App.css";

function App() {
    const images = [
        {
            img: img1,
            title: "SolidWorks Finite Element Analysis (Min FoS = 1.3)",
            description:
                "The SolidWorks Finite Element Analysis (FEA) confirms the structural reliability of the chassis with a minimum Factor of Safety (FoS) of 1.3. This validation was performed under simulated stall torque conditions, an extreme edge-case that is highly unlikely to manifest during standard autonomous operation",
        },
        {
            img: img2,
            title: "SolidWorks Assembly - Isometric View",
            description:
                "The isometric view showcases the fully integrated SolidWorks assembly of the InkBot Prototype 2, highlighting the modular 3D-printed chassis and the precision linear gantry. This design facilitates autonomous residential floor layout through a high-torque differential drive system and integrated sensor housing for accurate localization.",
        },
        {
            img: img3,
            title: "SolidWorks Assembly - Right Side View",
            description: "",
        },
        {
            img: img4,
            title: "SolidWorks Assembly - Top View",
            description: "",
        },
        {
            img: img5,
            title: "SolidWorks Assembly - Isometric Exlpoded View (No Fasteners)",
            description:
                "This isometric exploded view reveals the internal component layout and material distribution of the InkBot Prototype 2 assembly. Structural components are fabricated from grey PLA while yellow TPU is utilized for the drive wheels, with all fasteners omitted to maintain visual clarity of the internal subsystems.",
        },
        {
            img: img6,
            title: "SolidWorks Assembly - Isometric Exlpoded View (No Fasteners)",
            description:
                "This isometric exploded view reveals the internal component layout and material distribution of the InkBot Prototype 2 assembly. Structural components are fabricated from grey PLA while yellow TPU is utilized for the drive wheels, fasteners are shown in light grey.",
        },
        {
            img: img7,
            title: "SolidWorks Assembly - Prototype 1",
            description:
                "The SolidWorks assembly for Prototype 1 represents the project's initial proof-of-concept stage, designed purely to validate the mechanics of the two-wheel differential drive movement. This foundational iteration allowed for the testing of basic locomotion and steering logic before progressing to the more advanced, site-ready Prototype 2.",
        },
        {
            img: img8,
            title: "Bambu Studios 3D-Printing Preparation",
            description:
                "The Bambu Studio interface displays the 3D-printing preparation for an InkBot Prototype 2 component, utilizing tree-like support structures to maintain the geometric fidelity of the complex chassis design. This slicing stage configures toolpaths for the ruggedized PLA material to ensure the structural integrity required for autonomous jobsite navigation.",
        },
        {
            img: img9,
            title: "Bambu Studio - High Strength Modifiers",
            description:
                "The Bambu Studio interface illustrates the strategic placement of high-strength modifiers, indicated by the yellow, slightly transparent shapes. These modifiers are integrated at critical connections and potential weak points to maximize the structural integrity of the 3D-printed components during assembly and jobsite operation.",
        },
        {
            img: img10,
            title: "Sharpie Legibility Testing",
            description:
                "The Sharpie legibility test evaluates marking performance on common subfloor surfaces, specifically plywood and concrete. The marker was left uncapped for the indicated 0, 20, and 40-minute intervals between markings to assess ink durability and visibility during operation.",
        },
        {
            img: img11,
            title: "Mobile App - Floor Plan Upload",
            description:
                "DXF floor plan files can be uploaded to the mobile app to be converted into instructions for the InkBot to mark on the jobsite.",
        },
        {
            img: img12,
            title: "Mobile App - Point Marking Preview",
            description:
                "Preview interface for reviewing, selecting, and editing the points to be marked by the InkBot.",
        },
    ];

    return (
        <>
            <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[hsl(220,15%,25%,0.5)] bg-[hsl(220,15%,10%,0.8)] backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-xl tracking-wider">
                        <img
                            src={logo}
                            alt="InkBot Logo"
                            className="h-10 w-10 rounded-full"
                        />
                        <h2>InkBot</h2>
                    </div>
                </div>
            </nav>
            <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-16 z-10">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-[hsl(220,15%,10%,0.4)] via-[hsl(220,15%,10%,0.9)] to-[hsl(220,15%,10%,0.9)] z-10"></div>
                    <img
                        src={splash}
                        className="w-full h-full object-cover opacity-10 mix-blend-overlay"
                    ></img>
                </div>
                <div className="relative z-20 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
                    <h1 className="animate-fade-in-up-2 text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500 mb-6 leading-none uppercase">
                        InkBot
                        <br></br>
                        <span className="text-[hsl(220,15%,10%)] bg-[hsl(35,90%,55%)] px-4 py-1 mt-2 inline-block shadow-[8px_8px_0px_rgba(255,255,255,0.1)] border-2 border-[hsl(35,90%,55%)]">
                            Showcase
                        </span>
                    </h1>
                    <p className="animate-fade-in-up-3 text-xl md:text-2xl text-[hsl(220,10%,65%)] max-w-2xl mt-8 font-light border-l-4 border-[hsl(35,90%,55%)] pl-6 text-left">
                        InkBot automates the process of marking wall lines on
                        framing sites, helping streamline the framing workflow
                        and reduce manual effort.
                    </p>
                </div>
            </section>
            <section className="relative py-24 z-10 border-t border-[hsl(220,15%,25%,0.5)] bg-[hsl(220,15%,10%,0.5)] backdrop-blur-sm">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex items-end gap-4 mb-12 border-b border-[hsl(220,15%,25%,0.5)] pb-4">
                        <div className="text-4xl font-bold text-[hsl(40,20%,95%)] uppercase tracking-wide">
                            Project{" "}
                            <span className="text-[hsl(35,90%,55%)]">Demo</span>
                        </div>
                    </div>
                    <div className="relative aspect-video w-full bg-[hsl(220,15%,14%)] border border-[hsl(220,15%,25%)] shadow-2xl group overflow-hidden">
                        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[hsl(35,90%,55%)] z-20 pointer-events-none"></div>
                        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[hsl(35,90%,55%)] z-20 pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[hsl(35,90%,55%)] z-20 pointer-events-none"></div>
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[hsl(35,90%,55%)] z-20 pointer-events-none"></div>
                        <iframe
                            width="100%"
                            height="100%"
                            src="https://www.youtube.com/embed/uZzCwFk1YZA"
                            title="YouTube video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            </section>
            <section className="relative py-24 z-10 bg-card border-y border-[hsl(220,15%,25%,0.5)] shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
                        <div className="lg:col-span-4 flex flex-col">
                            <h2 className="text-3xl font-bold text-[hsl(40,20%,95%)] mb-8 pb-4 border-b border-[hsl(220,15%,25%,0.5)] uppercase tracking-wide">
                                Technical{" "}
                                <span className="text-[hsl(35,90%,55%)]">
                                    Specs
                                </span>
                            </h2>
                            <div className="flex-grow space-y-4">
                                <div className="flex items-start gap-4 p-4 border border-[hsl(220,15%,25%,0.4)] bg-[hsl(220,15%,10%,0.5)] hover:border-[hsl(35,90%,55%,0.5)] transition-colors">
                                    <div className="p-2 bg-[hsl(220,15%,20%)] text-[hsl(35,90%,55%)]">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            class="lucide lucide-ruler w-6 h-6"
                                            aria-hidden="true"
                                        >
                                            <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"></path>
                                            <path d="m14.5 12.5 2-2"></path>
                                            <path d="m11.5 9.5 2-2"></path>
                                            <path d="m8.5 6.5 2-2"></path>
                                            <path d="m17.5 15.5 2-2"></path>
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="font-mono text-xs text-[hsl(220,10%,65%)] tracking-wider mb-1">
                                            DIMENSIONS (L x W x H)
                                        </h4>
                                        <p className="font-semibold text-md">
                                            454 mm x 286 mm x 301 mm
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-4 border border-[hsl(220,15%,25%,0.4)] bg-[hsl(220,15%,10%,0.5)] hover:border-[hsl(35,90%,55%,0.5)] transition-colors">
                                    <div className="p-2 bg-[hsl(220,15%,20%)] text-[hsl(35,90%,55%)]">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            class="lucide lucide-hard-hat w-6 h-6"
                                            aria-hidden="true"
                                        >
                                            <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5"></path>
                                            <path d="M14 6a6 6 0 0 1 6 6v3"></path>
                                            <path d="M4 15v-3a6 6 0 0 1 6-6"></path>
                                            <rect
                                                x="2"
                                                y="15"
                                                width="20"
                                                height="4"
                                                rx="1"
                                            ></rect>
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="font-mono text-xs text-[hsl(220,10%,65%)] tracking-wider mb-1">
                                            MASS
                                        </h4>
                                        <p className="font-semibold text-md">
                                            4.2 kg (9.25 lbs)
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-4 border border-[hsl(220,15%,25%,0.4)] bg-[hsl(220,15%,10%,0.5)] hover:border-[hsl(35,90%,55%,0.5)] transition-colors">
                                    <div className="p-2 bg-[hsl(220,15%,20%)] text-[hsl(35,90%,55%)]">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            class="lucide lucide-cpu w-6 h-6"
                                            aria-hidden="true"
                                        >
                                            <path d="M12 20v2"></path>
                                            <path d="M12 2v2"></path>
                                            <path d="M17 20v2"></path>
                                            <path d="M17 2v2"></path>
                                            <path d="M2 12h2"></path>
                                            <path d="M2 17h2"></path>
                                            <path d="M2 7h2"></path>
                                            <path d="M20 12h2"></path>
                                            <path d="M20 17h2"></path>
                                            <path d="M20 7h2"></path>
                                            <path d="M7 20v2"></path>
                                            <path d="M7 2v2"></path>
                                            <rect
                                                x="4"
                                                y="4"
                                                width="16"
                                                height="16"
                                                rx="2"
                                            ></rect>
                                            <rect
                                                x="8"
                                                y="8"
                                                width="8"
                                                height="8"
                                                rx="1"
                                            ></rect>
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="font-mono text-xs text-[hsl(220,10%,65%)] tracking-wider mb-1">
                                            BATTERY LIFE
                                        </h4>
                                        <p className="font-semibold text-md">
                                            2.5 Hours
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 p-4 border border-[hsl(220,15%,25%,0.4)] bg-[hsl(220,15%,10%,0.5)] hover:border-[hsl(35,90%,55%,0.5)] transition-colors">
                                    <div className="p-2 bg-[hsl(220,15%,20%)] text-[hsl(35,90%,55%)]">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            class="lucide lucide-settings w-6 h-6"
                                            aria-hidden="true"
                                        >
                                            <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"></path>
                                            <circle
                                                cx="12"
                                                cy="12"
                                                r="3"
                                            ></circle>
                                        </svg>
                                    </div>
                                    <div>
                                        <h4 className="font-mono text-xs text-[hsl(220,10%,65%)] tracking-wider mb-1">
                                            Working Speed
                                        </h4>
                                        <p className="font-semibold text-md">
                                            0.2 m/s
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-8 p-6 border-l-2 border-[hsl(35,90%,55%)] bg-[hsl(35,90%,55%,0.05)]">
                                    <h4 className="font-bold text-[hsl(35,90%,55%)] mb-2 flex items-center gap-2 uppercase">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            class="lucide lucide-file-text w-5 h-5"
                                            aria-hidden="true"
                                        >
                                            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
                                            <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
                                            <path d="M10 9H8"></path>
                                            <path d="M16 13H8"></path>
                                            <path d="M16 17H8"></path>
                                        </svg>
                                        User Manual
                                    </h4>
                                    <p className="text-sm text-[hsl(220,10%,65%)] mb-6 font-light">
                                        A guide covering setup, operation, and
                                        basic use of the Inkbot system.
                                    </p>
                                    <a
                                        href={manual}
                                        download
                                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[hsl(35,90%,55%)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 font-display shadow h-9 px-4 py-2 w-full bg-[hsl(35,90%,55%)] text-[hsl(40,20%,95%)] hover:bg-[hsl(35,90%,55%,0.9)] font-bold tracking-wider rounded-none uppercase"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            className="lucide lucide-download w-4 h-4 mr-2"
                                            aria-hidden="true"
                                        >
                                            <path d="M12 15V3"></path>
                                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                            <path d="m7 10 5 5 5-5"></path>
                                        </svg>{" "}
                                        Download PDF
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-8">
                            <h2 className="text-3xl font-bold text-[hsl(40,20%,95%)] mb-8 pb-4 border-b border-[hsl(220,15%,25%,0.5)] uppercase tracking-wide">
                                InkBot{" "}
                                <span className="text-[hsl(35,90%,55%)]">
                                    Manual
                                </span>
                            </h2>
                            <div className="h-[600px] w-full border border-[hsl(220,15%,25%)] bg-[hsl(220,15%,10%)] relative flex flex-col">
                                <div className="flex-grow border border-dashed border-[hsl(220,15%,25%,0.5)] m-2 relative flex items-center justify-center bg-[hsl(220,15%,10%,0.3)]">
                                    <iframe
                                        src={manual}
                                        title="User Manual"
                                        width="100%"
                                        height="100%"
                                        className="w-full h-full"
                                        style={{ border: "none" }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="relative py-24 z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4 uppercase tracking-wide">
                        InkBot{" "}
                        <span className="text-[hsl(35,90%,55%)]">Gallery</span>
                    </h2>
                    <div class="w-24 h-1 bg-[hsl(35,90%,55%)] mx-auto shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-12">
                    {images.map((img, idx) => (
                        <div className="flex flex-col">
                            <div
                                key={idx}
                                className="group flex items-center justify-center bg-[hsl(220,15%,14%)] border border-[hsl(220,15%,25%)] p-2 cursor-pointer hover:border-[hsl(35,90%,55%)] transition-colors duration-300"
                                style={{
                                    minHeight: "200px",
                                    minWidth: "200px",
                                }} // optional: for consistent grid sizing
                            >
                                <img
                                    src={img.img}
                                    alt={`Project Photo ${idx + 1}`}
                                    className="max-h-80 max-w-full object-contain"
                                    style={{ display: "block" }}
                                />
                            </div>
                            <div className="pt-3 pb-1 border-l-2 border-[hsl(35,90%,55%)] pl-3 mt-2">
                                <h4 className="font-bold uppercase tracking-wider text-sm text-foreground">
                                    {img.title}
                                </h4>
                                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                    {img.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}

export default App;
