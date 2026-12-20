import React, { useState } from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import '../assets/styles/Project.scss';
import stepAheadCover from '../assets/project-media/stepahead-edge-ai-wearable/stepahead-thumbnail.jpg';
import hackathonImg from '../assets/project-media/assistive-robot-hackathon/img.png';
import px4Gazebo from '../assets/project-media/px4-fsm-drone/gazebo_sitl.jpg';
import px4MissionLog from '../assets/project-media/px4-fsm-drone/fsm_mission_log.jpg';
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
    featured?: boolean;
    media?: MediaItem[];
}

const projects: ProjectData[] = [
    {
        title: "Imitation Learning for Bimanual Manipulation on a Semi-Humanoid Robot",
        period: "Master's Thesis · October 2026 - March 2027",
        description: "Built a bimanual semi-humanoid from a Dobot X-Trainer together with an end-to-end teleoperation-to-deployment imitation learning pipeline, capturing 500 demonstrations across three RGB-D cameras at 30 Hz. Trained and deployed five policies on the real robot — ACT, Diffusion Policy, SmolVLA, π0.5, and GR00T N1.7 — for human-robot handover and bimanual box manipulation. Room-invariant training uses SAM2 and Grounding DINO masks across 156k frames, with VLA fine-tuning run on an A100/H100 HPC cluster.",
        technologies: ["LeRobot", "ACT", "Diffusion Policy", "VLA Fine-Tuning", "SAM2", "PyTorch"],
        featured: true
    },
    {
        title: "StepAhead: Edge-AI Wearable for Freezing of Gait",
        period: "December 2026",
        description: "Built at KA:IGNITE 2026 (Edge AI track, KIT Karlsruhe), this is the home-unit vision stage of a three-device wearable that detects freezing-of-gait episodes in Parkinson's patients and cues them with rhythmic 102 bpm vibration in under a second, running fully offline over a local network. YOLOv8m-pose runs on a Raspberry Pi 5 with a Hailo-8 NPU (26 TOPS) for camera-based hip-motion detection, confirming episodes flagged by an on-leg 1D-CNN — tuned to 0.85 sensitivity and 0.73 specificity on a 9-patient leave-one-out evaluation.",
        technologies: ["Raspberry Pi 5", "Hailo-8 NPU", "YOLOv8-pose", "Edge AI", "OpenCV"],
        githubUrl: "https://github.com/Abhi-creator1/StepAhead",
        media: [{ src: stepAheadCover, type: 'image' }]
    },
    {
        title: "Assistive Robot Hackathon",
        period: "June 2026",
        description: "Built in 36 hours at HackLab Robotics × AI (CIC Berlin), this agentic assistant interprets natural-language voice and chat commands for end-to-end object manipulation on the NormaCore Eirobot — covering perception, grasping, stacking, delivery, and task verification. A calibrated pixel-to-joint scheme maps overhead-camera coordinates straight to arm waypoints via a pre-taught grid, bypassing inverse kinematics, with a fine-tuned SmolVLA policy integrated as an alternate learned execution path.",
        technologies: ["Claude Agent SDK", "MCP", "Computer Vision", "HRI"],
        githubUrl: "https://github.com/Jaseelkt007/Robotics_berlin_hack",
        media: [{ src: hackathonImg, type: 'image' }]
    },
    {
        title: "Remote Robotics Training Platform",
        period: "April 2025 - Present",
        description: "A browser-accessible remote robotics laboratory built with TU Freiburg on Docker and Edrys Lite, giving students hands-on control of a real 4-DOF arm without physical lab access. Runs on an NVIDIA Jetson Xavier NX with multi-architecture (AMD64/ARM64) builds and is in active use in the university teaching lab. Implements MoveIt 2 pick-and-place on the arm's ros2_control stack, with the URDF/xacro description driving both planning and simulation, and exposes direct ROS 2 terminal access to the arm's Teensy microcontroller so students work against real embedded hardware. Currently contributing to an evaluation paper assessing the platform through a 50+ student survey.",
        technologies: ["ROS 2", "MoveIt 2", "micro-ROS", "Docker", "Jetson Xavier NX"],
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
        description: "Built in 48 hours at the EPFL Hackathon (Lausanne), this imitation learning system collected 150 expert demonstrations across 3 fruit categories and trained an ACT policy on H200 GPU compute via HuggingFace LeRobot. The policy achieved ~60% task success at 30K of 100K training steps with consistent colour-based object discrimination.",
        technologies: ["LeRobot", "ACT", "Hugging Face", "PyTorch"],
        media: [
            { src: fruitImg1, type: 'image' },
            { src: fruitImg2, type: 'image' },
        ]
    },
    {
        title: "Finite State Machine for PX4 Autopilot",
        period: "December 2025",
        description: "A Rust ROS 2 node for autonomous PX4 flight control, bridged to the flight controller through the Micro XRCE-DDS Agent and running fully autonomous offboard control at 10 Hz inside a reproducible Docker environment. The state machine covers the whole mission lifecycle — pose validation, arm, takeoff, square-pattern waypoint flight, return-to-launch, land, disarm — with telemetry logged to console and CSV, validated end-to-end in PX4 SITL with Gazebo.",
        technologies: ["Rust", "ROS 2", "PX4", "Gazebo", "Docker"],
        githubUrl: "https://github.com/Abhi-creator1/PX4_Drone_Development",
        media: [
            { src: px4Gazebo, type: 'image' },
            { src: px4MissionLog, type: 'image' },
        ]
    },
    {
        title: "Autonomous Navigation on Unitree Go1",
        period: "October 2025 - December 2025",
        description: "A full ROS 2 indoor mapping and navigation stack for the Unitree Go1 quadruped: real-time SLAM with slam_toolbox building a LiDAR-based 2D occupancy grid, and autonomous goal-based navigation through Nav2 with global/local planning, obstacle avoidance, and AMCL localization. A TCP relay bridges the Go1's onboard ROS 1 stack across the network boundary to the external ROS 2 workspace, and a custom C++ hardware interface layer — cmd_vel-to-Unitree high-level conversion, an active-motion keepalive node, and an odometry publisher — connects Nav2 output to the robot's proprietary UDP control interface, all without modifying its firmware. Validated end to end on real hardware.",
        technologies: ["ROS 1", "ROS 2", "Nav2", "slam_toolbox", "C++"],
        githubUrl: "https://github.com/Abhi-creator1/unitree_go1_nav",
        media: [
            { src: go1Video, type: 'video' },
            { src: go1Demo, type: 'video' },
        ]
    },
    {
        title: "LLM-Controlled UR5e Cobot",
        period: "July 2025 - November 2025",
        description: "A conversational robot-control agent built on NASA/JPL's ROSA framework, mapping natural-language commands to safe joint and Cartesian (TCP) motions on a UR5e collaborative robot. Configured and evaluated multiple LLM backends — LLaMA, Qwen, and Deepseek — observing ~5 s typical command-to-execution latency depending on backend. Integrates MoveIt 2 motion planning, the UR ROS 2 driver, and the FZI cartesian_controllers plugin for real-time joint-state and pose feedback, with joint-limit and workspace safety constraints enforced in the control logic. Validated on both simulated and real UR5e hardware.",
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
        <article className={`project${project.featured ? ' project--featured' : ''}`}>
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
