import React, { useState } from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import '../assets/styles/Project.scss';
import hackathonImg from '../assets/project-media/assistive-robot-hackathon/img.png';
import sacDemo from '../assets/project-media/curriculum-sac-7dof-manipulation/Simulation_Demo.gif';
import sacFig1 from '../assets/project-media/curriculum-sac-7dof-manipulation/Figure_1.png';
import sacFig2 from '../assets/project-media/curriculum-sac-7dof-manipulation/Figure_2.png';
import remoteLabImg from '../assets/project-media/remote-robotics-training-platform/Edrys_lab_logo.png';
import disasterPreview from '../assets/project-media/disaster-response-robot/preview.JPG';
import disasterDesign from '../assets/project-media/disaster-response-robot/DESIGN.jpg';
import disasterS2 from '../assets/project-media/disaster-response-robot/s2.jpg';
import go1Video from '../assets/project-media/unitree-go1-navigation/go1mapping.mp4';
import go1Demo from '../assets/project-media/unitree-go1-navigation/go1_demo.mp4';
import ur5eImg from '../assets/project-media/llm-controlled-ur5e/youtubeSS.png';
import ur5eVideo from '../assets/project-media/llm-controlled-ur5e/ur_demo.mp4';
const fruitImg1 = require('../assets/project-media/fruit-sorting-robot/img (1).jpeg') as string;
const fruitImg2 = require('../assets/project-media/fruit-sorting-robot/img (2).jpeg') as string;

interface MediaItem {
    src: string;
    type: 'image' | 'video';
}

interface ProjectData {
    title: string;
    period: string;
    description: string;
    technologies: string[];
    githubUrl?: string;
    media?: MediaItem[];
}

const projects: ProjectData[] = [
    {
        title: "Assistive Robot Hackathon",
        period: "June 2026",
        description: "Built in 36 hours at HackLab Robotics × AI (CIC Berlin), this agentic assistant interprets natural-language voice and chat commands for end-to-end object manipulation on the NormaCore Eirobot — covering perception, grasping, stacking, delivery, and task verification. A dense calibration grid approach enables precise natural-language-driven object localization across the robot's full reach envelope.",
        technologies: ["Claude Agent SDK", "MCP", "Computer Vision", "HRI"],
        githubUrl: "https://github.com/Jaseelkt007/Robotics_berlin_hack",
        media: [{ src: hackathonImg, type: 'image' }]
    },
    {
        title: "Remote Robotics Training Platform",
        period: "April 2025 - Present",
        description: "A browser-accessible remote robotics laboratory built on Docker and Edrys Lite, giving students hands-on control of a real 4-DOF robotic arm without physical lab access. Integrates ROS 2 Humble, MoveIt 2, RViz, XPRA, live camera streaming, and USB passthrough — all containerized with automated microROS workflows and persistent workspaces.",
        technologies: ["ROS 2", "MoveIt 2", "Docker", "XPRA", "Teensy"],
        githubUrl: "https://github.com/Abhi-creator1/microROS_remote_lab",
        media: [{ src: remoteLabImg, type: 'image' }]
    },
    {
        title: "Curriculum-Based SAC for 7-DOF Manipulation",
        period: "February 2026 - March 2026",
        description: "Implemented a Soft Actor-Critic agent in PyBullet for continuous control of a 7-DOF KUKA iiwa. A custom curriculum learning pipeline with progressive target distributions and reward shaping improved sample efficiency and training stability, reaching ~80% task success within 500 episodes.",
        technologies: ["PyTorch", "PyBullet", "SAC", "Curriculum Learning"],
        githubUrl: "https://github.com/Abhi-creator1/deep-rl-sac",
        media: [
            { src: sacDemo, type: 'image' },
            { src: sacFig1, type: 'image' },
            { src: sacFig2, type: 'image' },
        ]
    },
    {
        title: "Fruit Sorting Robot",
        period: "May 2026",
        description: "Built in 48 hours at the EPFL Hackathon (Lausanne), this imitation learning system collected 150 expert demonstrations across 3 fruit categories and trained an ACT policy on H200 GPU compute via HuggingFace LeRobot. The policy achieved ~60% task success at 30K training steps with consistent colour-based object discrimination.",
        technologies: ["LeRobot", "ACT", "Hugging Face", "AWS"],
        media: [
            { src: fruitImg1, type: 'image' },
            { src: fruitImg2, type: 'image' },
        ]
    },
    {
        title: "Autonomous Navigation on Unitree Go1",
        period: "October 2025 - December 2025",
        description: "Established a real-time UDP bridge to stream LiDAR scan data from the Unitree Go1's onboard ROS 1 stack to a ROS 2 navigation pipeline on a remote workstation — enabling AMCL-based localization and autonomous indoor mapping on a quadrupedal robot without modifying its proprietary firmware.",
        technologies: ["ROS 1", "ROS 2", "LiDAR", "IMU", "AMCL"],
        githubUrl: "https://github.com/Abhi-creator1/unitree_go1_nav",
        media: [
            { src: go1Video, type: 'video' },
            { src: go1Demo, type: 'video' },
        ]
    },
    {
        title: "LLM-Controlled UR5e Cobot",
        period: "July 2025 - November 2025",
        description: "A conversational robot-control system (ROSA framework) that maps natural-language commands to safe joint and Cartesian motions on a UR5e collaborative robot. Integrates LLM-based intent parsing, MoveIt 2 motion planning, and UR driver interfaces with constraint-aware collision avoidance — achieving ~5 s average response time from text to execution.",
        technologies: ["ROS 2", "UR5e", "MoveIt 2", "LangChain", "LLM"],
        githubUrl: "https://github.com/Abhi-creator1/ur5e_ai_agent",
        media: [
            { src: ur5eImg, type: 'image' },
            { src: ur5eVideo, type: 'video' },
        ]
    },
    {
        title: "Disaster Response Robot",
        period: "October 2020 - May 2021",
        description: "Bachelor thesis: a UGV designed for disaster environments, combining pyroelectric and Doppler sensors for passive human detection with an ESP32-CAM and YOLO-based vision pipeline for active recognition. Achieved >88% detection accuracy under varying lighting conditions, with the full mechanical assembly designed in SolidWorks.",
        technologies: ["SolidWorks", "YOLO", "Arduino", "Sensor Fusion"],
        media: [
            { src: disasterPreview, type: 'image' },
            { src: disasterDesign, type: 'image' },
            { src: disasterS2, type: 'image' },
        ]
    }
];

interface ProjectCardProps {
    project: ProjectData;
}

function ProjectCard({ project }: ProjectCardProps) {
    const [index, setIndex] = useState(0);
    const items = project.media ?? [];
    const total = items.length;
    const current = items[index];

    const prev = (e: React.MouseEvent) => {
        e.preventDefault();
        setIndex((i) => (i - 1 + total) % total);
    };
    const next = (e: React.MouseEvent) => {
        e.preventDefault();
        setIndex((i) => (i + 1) % total);
    };

    return (
        <article className="project">
            <div className={`project-media${current ? ' project-media--filled' : ''}`}
                 aria-label={`${project.title} media`}>
                {current ? (
                    <>
                        {current.type === 'video' ? (
                            <video key={current.src} autoPlay muted loop playsInline>
                                <source src={current.src} type="video/mp4" />
                            </video>
                        ) : (
                            <img src={current.src} alt={`${project.title} slide ${index + 1}`} />
                        )}
                        {total > 1 && (
                            <>
                                <button className="slider-btn slider-btn--prev" onClick={prev} aria-label="Previous">
                                    <ChevronLeftIcon />
                                </button>
                                <button className="slider-btn slider-btn--next" onClick={next} aria-label="Next">
                                    <ChevronRightIcon />
                                </button>
                                <div className="slider-dots">
                                    {items.map((_, i) => (
                                        <span
                                            key={i}
                                            className={`slider-dot${i === index ? ' slider-dot--active' : ''}`}
                                            onClick={() => setIndex(i)}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </>
                ) : (
                    <span>Media coming soon</span>
                )}
            </div>
            <p className="project-period">{project.period}</p>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="project-tags">
                {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                ))}
            </div>
            {project.githubUrl ? (
                <a
                    className="project-link"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} GitHub repository`}
                >
                    <GitHubIcon /> View on GitHub
                </a>
            ) : (
                <div className="project-link-pending" aria-label="GitHub repository link coming soon">
                    <GitHubIcon /> Repository coming soon
                </div>
            )}
        </article>
    );
}

function Project() {
    return (
        <div className="projects-container" id="projects">
            <h1>Featured Projects</h1>
            <p className="projects-intro">
                Selected robotics projects spanning control, simulation, robot learning,
                perception, and embedded systems.
            </p>
            <div className="projects-grid">
                {projects.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                ))}
            </div>
        </div>
    );
}

export default Project;
