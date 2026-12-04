{/* imports */}

import { Outlet, Link } from "react-router-dom"
import { useState, useEffect } from "react";

{/* initialization */}



{/* processing */}



{/* display */}

export function Layout() {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        function onScroll() {
            const winScrolled = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScrolled / height) * 100;

            setScrollProgress(scrolled);
        }

        window.addEventListener("scroll", onScroll);
        return () => { window.removeEventListener("scroll", onScroll); }
    }, []);

    return (
        <div>
            <header>
                <h1><Link to="/" state={{ scrollTo: "page_one" }}>StemaSeer</Link></h1>

                <nav id="header_links_container">
                    <h2><Link to="/" state={{ scrollTo: "page_one" }}>Introduction</Link></h2>
                    {/* 
                    <h2><Link to="/timeline" state={{ scrollTo: "page_one" }}>Timeline</Link></h2>
                    pages will be added / filled out as needed 
                    <h2>WIP 1</h2>
                    <h2>WIP 2</h2> */}
                    <h2><a href="https://nasahunch.com/projects/sft-2026-27-llaso-project-4-ai-predictive-maintenance-for-lunar-robots-n77o9n3o27fhozkq28jootsy" target="_blank">NASA HUNCH</a></h2>
                </nav>

                <div id="scroll_bar"><div id="scroll_progress" style={{ width: `${scrollProgress}%` }}></div></div>
            </header>

            <div id="container">
                <main>
                    <Outlet />

                    <section id="footer">
                        <div id="description">
                            <h2>StemaSeer</h2>
                            <p>Using telemetry data that it constantly updates straight from the rover's components and outside variables (such as the quality of the terrain, or the temperature outside of the rover), StemaSeer classifies rovers based on their healthiness (time–to–failure) and, if needed, sends them back to a garage where they would receive repairs. By doing so, with some scaling, entire fleets can continue to run without constant human supervision.</p>
                        </div>

                        <nav>
                            <div>
                                <h2><Link to="/" state={{ scrollTo: "page_one" }}>Introduction</Link></h2>
                                <p><Link to="/" state={{ scrollTo: "page_one" }}>✦ Overview</Link></p>
                                <p><Link to="/" state={{ scrollTo: "caption" }}>✦ Meet The Team</Link></p>
                                <p><Link to="/" state={{ scrollTo: "page_two" }}>✦ Significance</Link></p>
                            </div>

                            <div>
                                <h2><Link to="/timeline" state={{ scrollTo: "page_one" }}>Timeline</Link></h2>
                                <p><Link to="/timeline" state={{ scrollTo: "page_one" }}>✦ Initialization</Link></p> {/* pre-PDR */}
                                <p><Link to="/timeline" state={{ scrollTo: "page_two" }}>✦ PDR Period</Link></p> {/* PDR - CDR */}
                                <p><Link to="/timeline" state={{ scrollTo: "page_three" }}>✦ CDR Period</Link></p> {/* CDR - presentation */}
                                <p><Link to="/timeline" state={{ scrollTo: "page_four" }}>✦ Presentation</Link></p> {/* competition & post-presentation (?) */}
                            </div>

                            {/* 
                            <div>
                                <h2>Category</h2>
                                <p><a>✦ Link</a></p>
                                <p><a>✦ Link</a></p>
                                <p><a>✦ Link</a></p>
                                <p><a>✦ Link</a></p>
                            </div>
                            
                            <div>
                                <h2>Category</h2>
                                <p><a>✦ Link</a></p>
                                <p><a>✦ Link</a></p>
                                <p><a>✦ Link</a></p>
                                <p><a>✦ Link</a></p>
                            </div>
                            */}
                        </nav>

                        <div id="footnote"><h2>© 2026 StemaSeer — CIS students of Tri-County RVTHS</h2></div>
                    </section>
                </main>
            </div>
        </div>
    )
}