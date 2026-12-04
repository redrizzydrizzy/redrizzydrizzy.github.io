{/* imports */}

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import "../style.scss";

{/* initialization */}



{/* processing */}



{/* display */}

export function Home() {
    {/* link director */}
    const location = useLocation();

    useEffect(() => {
        if (location.state?.scrollTo) {
            setTimeout(() => {
                document.getElementById(location.state.scrollTo)
                    ?.scrollIntoView({ behavior: "smooth" });
            }, 0);
        }
    }, [location.state]);

    return (
        <div id="home">
            <section id="page_one" className="page"> {/* introduction page */}
                <div id="description">
                    <h1 className="subtitle">PROJECT OVERVIEW</h1>

                    <p className="paragraph">At its simplest, StemaSeer is a machine learning model that acts as both an automated diagnostic tester and a paramedic for NASA's lunar rovers.</p>
                    <p className="paragraph">Using telemetry data that it constantly updates straight from the rover's components and outside variables (such as the quality of the terrain, or the temperature outside of the rover), StemaSeer classifies rovers based on their healthiness (time–to–failure) and, if needed, sends them back to a garage where they would receive repairs. By doing so, with some scaling, entire fleets can continue to run without constant human supervision.</p>
                    <p className="paragraph">Of course, StemaSeer is more than this. Using machine learning, an astronaut or operator can interact directly with the system. StemaSeer can answer questions such as "Which robots are at risk?" or "With the current state of this robot, can it complete this mission?" with a brief summary explaining why. Furthermore, because it uses machine learning, StemaSeer will be able to learn and adapt to foreign failure signatures, even if the rovers have never encountered them.</p>
                </div>

                <div id="image_container">
                    <img src="/images/apollo_eleven.webp" alt="Astronaut Buzz Aldrin; Apollo 11 Mission"/> <br></br>
                    <p id="caption"><em>Astronaut Buzz Aldrin standing on the Moon, facing a U.S. flag during the Apollo 11 mission.</em></p>
                </div>
            </section>

            <section id="section_one" className="section"> {/* meet the team section */}
                <h1>StemaSeer Staff <span>| Tri-County RVTHS · CIS</span></h1>

                <div id="cards_container">
                    <div className="card">
                        <img src="/images/Lucas.jpeg" alt="Placeholder" />

                        <div id="description">
                            <h1>Lucas Patel</h1>
                            <h2>AI Research Engineer</h2> <br></br>

                            <p>
                                <span>Contributions:</span> <br></br>
                                ✦ Funded the website you see now.
                            </p>
                        </div>
                    </div>

                    <div className="card">
                        <img src="/images/Alex.jpeg" alt="Placeholder"/>

                        <div id="description">
                            <h1>Alex Lopez</h1>
                            <h2>Lead Developer</h2> <br></br>

                            <p>
                                <span>Contributions:</span> <br></br>
                                ✦ Trained StemaSeer's machine learning model. <br></br>
                                ✦ Prompt engineering.
                            </p>
                        </div>
                    </div>

                    <div className="card">
                        <img src="/images/Levi.jpeg" alt="Placeholder"/>

                        <div id="description">
                            <h1>Levi Harter</h1>
                            <h2>Project Manager</h2> <br></br>

                            <p>
                                <span>Contributions:</span> <br></br>
                                ✦ Introduced NASA HUNCH to the CIS shop. <br></br>
                                ✦ Created the fault injector used for the system.
                            </p>
                        </div>
                    </div>

                    <div className="card">
                        <img src="/images/Matthew.jpeg" alt="Placeholder"/>

                        <div id="description">
                            <h1>Matthew Desrosiers</h1>
                            <h2>Web Designer / Developer</h2> <br></br>

                            <p>
                                <span>Contributions:</span> <br></br>
                                ✦ Built, designed and developed the <em>beautiful</em> website you see now. <br></br>
                                ✦ Designed and developed the <u><a href="https://docs.google.com/presentation/d/1pnfbVHi6ZkDCxS-iODXh9h06zjQiBvIyFuFCcTZtT5o/edit?usp=sharing" target="_blank">presentation</a></u> used for PDR.
                            </p>
                        </div>
                    </div>

                    <div className="card">
                        <img src="/images/Jon.jpeg" alt="Placeholder"/>

                        <div id="description">
                            <h1>Jonathan Gagne</h1>
                            <h2>Dashboard Designer / Developer</h2> <br></br>

                            <p>
                                <span>Contributions:</span> <br></br>
                                ✦ Built, designed, and developed the dashboard that displays the fleet's health.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="page_two" className="page">
                <div id="content">
                    <h1>PROJECT SIGNIFICANCE</h1>

                    <p>On the Moon, there isn't always a human supervising and inspecting rovers for damages or faults. Without this constant supervision, rovers are at risk of suddenly failing and being stranded far away from a repair garage, which can lead to timely recovery missions or costly replacement rovers. However, StemaSeer aims to help with this.</p>
                    <p>By analyzing telemetry data — which is constantly derived from the rover itself — StemaSeer's machine learning model can detect faults and regressions before the rover reaches a critical (or irredeemable) state.</p>
                    <p>In other words, operations for robots on missions can become much smoother using our project. StemaSeer enables the automation and remote supervision of rovers, as its machine learning model allows for self-diagnosis and automated repair without the need for any human intervention.</p>
                
                    <br></br><hr></hr><br></br>
                
                    <div><img src="/images/rover_placeholder.webp"/></div>
                    <div><img src="/images/lunar_rover.webp"/></div>
                    <div><img src="/images/moon.webp"/></div>
                </div>
                
                <aside id="sidebar">
                    <h1>OBJECTIVE</h1>

                    <p>Thankfully, not everything had to be done at once. We were able to break the large goal into smaller chunks, and by doing so, we were able to divide and conquer.</p>
                    <p>One of the largest aspects (and definitely the most time-consuming) was collecting telemetry data from the motors, joints, wheels, battery, and the overall thermal state of the rover.</p>
                    <p>From there, we had to ensure our system could detect anomalies and accurately predict failures according to data that could be changed later. Of course, we weren't given an actual fault injector, so we had to program one ourselves.</p>
                    <p>Next, we had to figure out a way to send damaged rovers to repair garages and automatically dispatch replacements.</p>
                    <p>Last but certainly not least, we needed to figure out a way to make sure the system could run accurately, even without human supervision or intervention.</p>
                </aside>
            </section>
        </div>
    )
}